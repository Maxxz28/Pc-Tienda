import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

const COUPONS_COLLECTION = 'cupones';

const normalizeCoupon = (snapshot) => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    codigo: data.codigo ?? snapshot.id,
    tipo: data.tipo === 'monto' ? 'monto' : 'porcentaje',
    valor: Number(data.valor) || 0,
    activo: data.activo !== false,
    creadoEn: typeof data.creadoEn?.toDate === 'function' ? data.creadoEn.toDate() : null,
  };
};

const normalizeCode = (code = '') => code.trim().toUpperCase();

export const getCoupons = async () => {
  const snapshot = await getDocs(collection(db, COUPONS_COLLECTION));
  return snapshot.docs
    .map(normalizeCoupon)
    .sort((a, b) => a.codigo.localeCompare(b.codigo, 'es'));
};

export const getCouponByCode = async (code) => {
  const id = normalizeCode(code);
  if (!id) return null;

  const snapshot = await getDoc(doc(db, COUPONS_COLLECTION, id));
  if (!snapshot.exists()) return null;

  const coupon = normalizeCoupon(snapshot);
  return coupon.activo ? coupon : null;
};

export const createCoupon = async ({ codigo, tipo, valor, activo = true }) => {
  const id = normalizeCode(codigo);
  if (!id) throw new Error('Ingresá un código de cupón.');

  await setDoc(doc(db, COUPONS_COLLECTION, id), {
    codigo: id,
    tipo: tipo === 'monto' ? 'monto' : 'porcentaje',
    valor: Number(valor) || 0,
    activo: Boolean(activo),
    creadoEn: serverTimestamp(),
  });

  return id;
};

export const updateCoupon = async (id, data) => {
  await updateDoc(doc(db, COUPONS_COLLECTION, id), data);
};

export const deleteCoupon = async (id) => {
  await deleteDoc(doc(db, COUPONS_COLLECTION, id));
};

export const calculateDiscount = (coupon, subtotal = 0) => {
  if (!coupon || subtotal <= 0) return 0;

  const raw = coupon.tipo === 'monto'
    ? coupon.valor
    : (subtotal * coupon.valor) / 100;

  return Math.max(0, Math.min(subtotal, Math.round(raw)));
};
