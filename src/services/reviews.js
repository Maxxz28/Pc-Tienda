import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';

const REVIEWS_COLLECTION = 'resenas';

const reviewId = (productId, userId) => `${productId}_${userId}`;

const toDate = (value) => {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  return new Date(value);
};

const normalizeReview = (snapshot) => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    productId: data.productId ?? '',
    userId: data.userId ?? '',
    userName: data.userName ?? 'Usuario',
    rating: Number(data.rating) || 0,
    comment: data.comment ?? '',
    creadoEn: toDate(data.creadoEn),
    actualizadoEn: toDate(data.actualizadoEn),
  };
};

const sortNewestFirst = (a, b) => {
  const dateA = a.actualizadoEn || a.creadoEn;
  const dateB = b.actualizadoEn || b.creadoEn;
  return (dateB?.getTime() || 0) - (dateA?.getTime() || 0);
};

export const getAllReviews = async () => {
  const snapshot = await getDocs(collection(db, REVIEWS_COLLECTION));
  return snapshot.docs.map(normalizeReview).sort(sortNewestFirst);
};

export const getReviewsByProduct = async (productId) => {
  const snapshot = await getDocs(
    query(collection(db, REVIEWS_COLLECTION), where('productId', '==', productId))
  );
  return snapshot.docs.map(normalizeReview).sort(sortNewestFirst);
};

export const saveReview = async ({ productId, userId, userName, rating, comment }) => {
  const ref = doc(db, REVIEWS_COLLECTION, reviewId(productId, userId));
  const existing = await getDoc(ref);
  const payload = {
    productId,
    userId,
    userName,
    rating: Number(rating),
    comment: comment.trim(),
    actualizadoEn: serverTimestamp(),
  };

  if (!existing.exists()) {
    payload.creadoEn = serverTimestamp();
  }

  await setDoc(ref, payload, { merge: true });
};

export const deleteReview = async (productId, userId) => {
  await deleteDoc(doc(db, REVIEWS_COLLECTION, reviewId(productId, userId)));
};

export const buildRatingMap = (reviews = []) => {
  const map = {};

  reviews.forEach((review) => {
    if (!review.productId) return;
    const current = map[review.productId] || { total: 0, count: 0 };
    current.total += review.rating;
    current.count += 1;
    map[review.productId] = current;
  });

  return Object.fromEntries(
    Object.entries(map).map(([productId, value]) => [
      productId,
      {
        value: value.count ? value.total / value.count : 0,
        count: value.count,
      },
    ])
  );
};
