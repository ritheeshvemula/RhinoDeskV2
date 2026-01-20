import { getProductById, getProducts } from '@/lib/firebase-server';
import { notFound } from 'next/navigation';
import { ProductView } from './components/product-view';

type ProductPageProps = {
  params: {
    productId: string;
  };
};

// Generate static pages for all products at build time
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    productId: product.id,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductById(params.productId);

  if (!product) {
    notFound();
  }

  return <ProductView product={product} />;
}
