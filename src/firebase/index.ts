'use client';

import { getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { FirebaseStorage, getStorage } from 'firebase/storage';

import { firebaseConfig } from './config-shared';

type FirebaseServices = {
  app: ReturnType<typeof initializeApp>;
  auth: Auth;
  firestore: Firestore;
  storage: FirebaseStorage;
};

let firebaseApp: ReturnType<typeof initializeApp>;
let auth: Auth;
let firestore: Firestore;
let storage: FirebaseStorage;

function initializeFirebase(): FirebaseServices {
  if (getApps().length === 0) {
    firebaseApp = initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);
    storage = getStorage(firebaseApp);
  } else {
    firebaseApp = getApp();
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);
    storage = getStorage(firebaseApp);
  }

  return { app: firebaseApp, auth, firestore, storage };
}

export { initializeFirebase };
export * from './provider';
export * from './auth/use-user';
