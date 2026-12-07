import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';

const FAVORITES_COLLECTION = 'favoritos';

const favoriteId = (uid, productId) => `${uid}_${productId}`;

export const getUserFavorites = async (uid) => {
  if (!uid) return [];
  const snapshot = await getDocs(
    query(collection(db, FAVORITES_COLLECTION), where('userId', '==', uid))
  );
  return snapshot.docs.map((item) => item.data().productId);
};

export const addFavorite = async (uid, productId) => {
  await setDoc(doc(db, FAVORITES_COLLECTION, favoriteId(uid, productId)), {
    userId: uid,
    productId,
    creadoEn: serverTimestamp(),
  });
};

export const removeFavorite = async (uid, productId) => {
  await deleteDoc(doc(db, FAVORITES_COLLECTION, favoriteId(uid, productId)));
};
