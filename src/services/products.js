import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

const PRODUCTS_COLLECTION = 'productos';

const normalizeProduct = (snapshot) => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    title: data.title ?? '',
    price: Number(data.price) || 0,
    category: data.category ?? '',
    subcategory: data.subcategory ?? null,
    description: data.description ?? '',
    image: data.image ?? '',
    stock: Number(data.stock) || 0,
  };
};

export const getProducts = async () => {
  const snapshot = await getDocs(collection(db, PRODUCTS_COLLECTION));
  return snapshot.docs
    .map(normalizeProduct)
    .sort((a, b) => a.title.localeCompare(b.title, 'es'));
};

export const getProductById = async (id) => {
  const snapshot = await getDoc(doc(db, PRODUCTS_COLLECTION, id));
  return snapshot.exists() ? normalizeProduct(snapshot) : null;
};

export const createProduct = async (product) => {
  const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
    ...product,
    creadoEn: serverTimestamp(),
  });
  return docRef.id;
};

export const updateProduct = async (id, product) => {
  await updateDoc(doc(db, PRODUCTS_COLLECTION, id), product);
};

export const deleteProduct = async (id) => {
  await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
};

/**
 * Carga el catálogo inicial de public/productos.json en Firestore.
 * Se usa una sola vez, desde el panel de administración.
 */
export const seedProducts = async () => {
  const response = await fetch('/productos.json');
  if (!response.ok) {
    throw new Error('No se pudo leer el archivo productos.json');
  }

  const products = await response.json();
  const batch = writeBatch(db);

  products.forEach((product) => {
    const data = { ...product };
    delete data.id;

    const ref = doc(collection(db, PRODUCTS_COLLECTION));
    batch.set(ref, {
      ...data,
      subcategory: data.subcategory ?? null,
      creadoEn: serverTimestamp(),
    });
  });

  await batch.commit();
  return products.length;
};
