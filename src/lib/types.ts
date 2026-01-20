import { type DocumentData, type WithFieldValue, type QueryDocumentSnapshot, type SnapshotOptions } from 'firebase/firestore';

export interface Product {
  id?: string;
  category: string;
  productType: string;
  productVariant?: string;
  name: string;
  description: string;
  colors?: string[];
  inStock: boolean;
  images: string[];
  hsl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductWithId extends Product {
  id: string;
}


export const productConverter = {
  toFirestore(product: WithFieldValue<Product>): DocumentData {
    const { id, ...data } = product;
    return data;
  },
  fromFirestore(snapshot: QueryDocumentSnapshot, options: SnapshotOptions): ProductWithId {
    const data = snapshot.data(options)!;
    const { createdAt, updatedAt, ...rest } = data;
    return {
      id: snapshot.id,
      ...rest,
      createdAt: createdAt?.toDate().toISOString(),
      updatedAt: updatedAt?.toDate().toISOString(),
    } as ProductWithId;
  },
};
