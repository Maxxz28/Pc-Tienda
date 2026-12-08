import {
  addDoc,
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';

const ORDERS_COLLECTION = 'pedidos';

export const ORDER_STATUSES = [
  { id: 'pendiente', label: 'Pendiente' },
  { id: 'enviado', label: 'Enviado' },
  { id: 'entregado', label: 'Entregado' },
  { id: 'cancelado', label: 'Cancelado' },
];

const toDate = (value) => {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  return new Date(value);
};

const normalizeHistory = (history) => {
  if (!Array.isArray(history)) return [];

  return history
    .filter((entry) => entry && entry.estado)
    .map((entry) => ({
      estado: entry.estado,
      fecha: toDate(entry.fecha),
    }));
};

const normalizeOrder = (snapshot) => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    userId: data.userId ?? '',
    userName: data.userName ?? '',
    userEmail: data.userEmail ?? '',
    items: Array.isArray(data.items) ? data.items : [],
    subtotal: Number(data.subtotal) || Number(data.total) || 0,
    descuento: Number(data.descuento) || 0,
    cupon: data.cupon ?? null,
    total: Number(data.total) || 0,
    datos: data.datos ?? {},
    estado: data.estado ?? 'pendiente',
    stockDescontado: Boolean(data.stockDescontado),
    historial: normalizeHistory(data.historial),
    creadoEn: toDate(data.creadoEn),
    actualizadoEn: toDate(data.actualizadoEn),
  };
};

const sortNewestFirst = (a, b) =>
  (b.creadoEn?.getTime() || 0) - (a.creadoEn?.getTime() || 0);

/**
 * Devuelve el recorrido de estados del pedido en orden cronológico.
 * Los pedidos anteriores al historial solo tienen la fecha de creación,
 * así que se completa con el estado actual y su última actualización.
 */
export const getOrderHistory = (order) => {
  if (!order) return [];

  const entries = [...(order.historial || [])];

  if (!entries.some((entry) => entry.estado === 'pendiente')) {
    entries.unshift({ estado: 'pendiente', fecha: order.creadoEn });
  }

  const lastStatus = entries[entries.length - 1]?.estado;
  if (order.estado && order.estado !== lastStatus) {
    entries.push({ estado: order.estado, fecha: order.actualizadoEn || order.creadoEn });
  }

  return entries;
};

export const createOrder = async ({ user, items, subtotal, descuento = 0, cupon = null, total, datos }) => {
  const ref = await addDoc(collection(db, ORDERS_COLLECTION), {
    userId: user.uid,
    userName: user.name,
    userEmail: user.email,
    items: items.map(({ id, title, price, quantity, image }) => ({
      id,
      title,
      price,
      quantity,
      image,
    })),
    subtotal: Number(subtotal) || Number(total) || 0,
    descuento: Number(descuento) || 0,
    cupon: cupon || null,
    total,
    datos,
    estado: 'pendiente',
    stockDescontado: false,
    historial: [{ estado: 'pendiente', fecha: Timestamp.now() }],
    creadoEn: serverTimestamp(),
    actualizadoEn: serverTimestamp(),
  });

  return ref.id;
};

/**
 * Revisa el stock actual de cada producto del carrito y devuelve
 * los que ya no alcanzan para la cantidad pedida.
 */
export const validateStock = async (items = []) => {
  const checks = await Promise.all(items.map(async (item) => {
    const snapshot = await getDoc(doc(db, 'productos', item.id));
    const available = snapshot.exists() ? Number(snapshot.data().stock) || 0 : 0;

    return {
      id: item.id,
      title: item.title,
      requested: Number(item.quantity) || 0,
      available,
    };
  }));

  return checks.filter((item) => item.requested > item.available);
};

export const getOrderById = async (id) => {
  const snapshot = await getDoc(doc(db, ORDERS_COLLECTION, id));
  return snapshot.exists() ? normalizeOrder(snapshot) : null;
};

/**
 * Cancela un pedido propio siempre que siga pendiente.
 * El stock recién se descuenta al pasar a "enviado", así que
 * cancelar un pedido pendiente no modifica unidades.
 */
export const cancelOrderByUser = async (orderId, uid) => {
  const ref = doc(db, ORDERS_COLLECTION, orderId);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    throw new Error('El pedido ya no existe.');
  }

  const order = snapshot.data();

  if (order.userId !== uid) {
    throw new Error('No podés cancelar un pedido que no es tuyo.');
  }

  if (order.estado !== 'pendiente') {
    throw new Error('Solo podés cancelar pedidos que todavía están pendientes.');
  }

  await updateDoc(ref, {
    estado: 'cancelado',
    actualizadoEn: serverTimestamp(),
    historial: arrayUnion({ estado: 'cancelado', fecha: Timestamp.now() }),
  });
};

export const getOrdersByUser = async (uid) => {
  if (!uid) return [];
  const snapshot = await getDocs(
    query(collection(db, ORDERS_COLLECTION), where('userId', '==', uid))
  );
  return snapshot.docs.map(normalizeOrder).sort(sortNewestFirst);
};

export const getAllOrders = async () => {
  const snapshot = await getDocs(collection(db, ORDERS_COLLECTION));
  return snapshot.docs.map(normalizeOrder).sort(sortNewestFirst);
};

export const updateOrder = async (id, updates) => {
  const payload = {
    ...updates,
    actualizadoEn: serverTimestamp(),
  };

  // Cada cambio de estado queda registrado para mostrarlo como línea de tiempo.
  if (updates.estado) {
    payload.historial = arrayUnion({ estado: updates.estado, fecha: Timestamp.now() });
  }

  await updateDoc(doc(db, ORDERS_COLLECTION, id), payload);
};

export const decrementStockForOrder = async (order) => {
  const batch = writeBatch(db);

  for (const item of order.items) {
    if (!item.id) continue;
    const ref = doc(db, 'productos', item.id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) continue;

    const currentStock = Number(snapshot.data().stock) || 0;
    batch.update(ref, { stock: Math.max(0, currentStock - item.quantity) });
  }

  await batch.commit();
};

/**
 * Devuelve al catálogo las unidades de un pedido que ya había
 * descontado stock (por ejemplo, cuando se cancela un envío).
 */
export const restoreStockForOrder = async (order) => {
  const batch = writeBatch(db);

  for (const item of order.items) {
    if (!item.id) continue;
    const ref = doc(db, 'productos', item.id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) continue;

    const currentStock = Number(snapshot.data().stock) || 0;
    batch.update(ref, { stock: currentStock + (Number(item.quantity) || 0) });
  }

  await batch.commit();
};
