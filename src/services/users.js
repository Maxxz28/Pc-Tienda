import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

const USERS_COLLECTION = 'usuarios';

export const getUserProfile = async (uid) => {
  const snapshot = await getDoc(doc(db, USERS_COLLECTION, uid));
  return snapshot.exists() ? { uid, ...snapshot.data() } : null;
};

export const getAllUsers = async () => {
  const snapshot = await getDocs(collection(db, USERS_COLLECTION));
  return snapshot.docs.map((item) => ({ uid: item.id, ...item.data() }));
};

export const createUserProfile = async (uid, { nombre, email }) => {
  await setDoc(doc(db, USERS_COLLECTION, uid), {
    nombre,
    email,
    rol: 'user',
    creadoEn: serverTimestamp(),
  });
};

export const updateUserProfile = async (uid, data) => {
  await updateDoc(doc(db, USERS_COLLECTION, uid), data);
};
