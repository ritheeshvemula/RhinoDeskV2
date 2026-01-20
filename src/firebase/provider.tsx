'use client';

import { createContext, useContext, useMemo } from 'react';
import { initializeFirebase } from './index';

type FirebaseContextValue = ReturnType<typeof initializeFirebase> | null;

const FirebaseContext = createContext<FirebaseContextValue>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const firebaseServices = useMemo(() => initializeFirebase(), []);

  return (
    <FirebaseContext.Provider value={firebaseServices}>
      {children}
    </FirebaseContext.Provider>
  );
}

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === null) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

export const useFirebaseApp = () => useFirebase().app;
export const useFirestore = () => useFirebase().firestore;
export const useAuth = () => useFirebase().auth;
export const useStorage = () => useFirebase().storage;
