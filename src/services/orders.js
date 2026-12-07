import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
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

const normalizeOrder = (snapshot) => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    userId: data.userId ?? '',
    userName: data.userName ?? '',
    userEmail: data.userEmail ?? '',
    items: Array.isArray(data.items) ? data.items : [],
    total: Number(data.total) || 0,
    datos: data.datos ?? {},
    estado: data.estado ?? 'pendiente',
    stockDescontado: Boolean(data.stockDescontado),
    creadoEn: toDate(data.creadoEn),
    actualizadoEn: toDate(data.actualizadoEn),
  };
};

const sortNewestFirst = (a, b) =>
  (b.creadoEn?.getTime() || 0) - (a.creadoEn?.getTime() || 0);

export const createOrder = async ({ user, items, total, datos }) => {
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
    total,
    datos,
    estado: 'pendiente',
    stockDescontado: false,
    creadoEn: serverTimestamp(),
    actualizadoEn: serverTimestamp(),
  });

  return ref.id;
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
  await updateDoc(doc(db, ORDERS_COLLECTION, id), {
    ...updates,
    actualizadoEn: serverTimestamp(),
  });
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
