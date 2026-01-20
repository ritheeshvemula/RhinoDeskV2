import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, getDoc, query, where, QueryConstraint } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config-shared';
import { type ProductWithId, productConverter } from '@/lib/types';
import { getCategoryById } from './data';

// This function initializes and returns a server-side instance of Firestore.
function getDb() {
  const apps = getApps();
  const app = apps.length > 0 ? getApp() : initializeApp(firebaseConfig);
  return getFirestore(app);
}

export async function getProducts(options?: { category?: string; subcategory?: string }): Promise<ProductWithId[]> {
  const db = getDb();
  const productsCollection = collection(db, 'products').withConverter(productConverter);
  
  const constraints: QueryConstraint[] = [];

  if (options?.category) {
    const categoryDetails = await getCategoryById(options.category);
    if (categoryDetails) {
        constraints.push(where('category', '==', categoryDetails.name));
    }
  }

  if (options?.subcategory) {
     constraints.push(where('productType', '==', options.subcategory));
  }
  
  const q = query(productsCollection, ...constraints);

  const snapshot = await getDocs(q);
  const products = snapshot.docs.map(doc => doc.data());
  return products;
}

export async function getProductById(id: string): Promise<ProductWithId | null> {
  const db = getDb();
  const productRef = doc(db, 'products', id).withConverter(productConverter);
  const snapshot = await getDoc(productRef);
  
  if (snapshot.exists()) {
    return snapshot.data();
  } else {
    return null;
  }
}
