'use client';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  Firestore,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { Product, productConverter } from '@/lib/types';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export function getProductsCollection(db: Firestore) {
  return collection(db, 'products').withConverter(productConverter);
}

export function addProduct(db: Firestore, product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) {
  const productsCollection = getProductsCollection(db);
  const data = {
    ...product,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  addDoc(productsCollection, data as any).catch((serverError) => {
    const permissionError = new FirestorePermissionError({
      path: productsCollection.path,
      operation: 'create',
      requestResourceData: data,
    });
    errorEmitter.emit('permission-error', permissionError);
    throw permissionError;
  });
}

export function updateProduct(db: Firestore, productId: string, product: Partial<Product>) {
    const productRef = doc(db, 'products', productId).withConverter(productConverter);
    const data = {
        ...product,
        updatedAt: serverTimestamp(),
    };
    updateDoc(productRef, data as any).catch((serverError) => {
        const permissionError = new FirestorePermissionError({
            path: productRef.path,
            operation: 'update',
            requestResourceData: data,
        });
        errorEmitter.emit('permission-error', permissionError);
        throw permissionError;
    });
}

export function deleteProduct(db: Firestore, productId: string) {
    const productRef = doc(db, 'products', productId);
    deleteDoc(productRef).catch((serverError) => {
        const permissionError = new FirestorePermissionError({
            path: productRef.path,
            operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
        throw permissionError;
    });
}
