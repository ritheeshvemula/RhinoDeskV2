'use client';

import { useFirestore } from '@/firebase';
import { getProductsCollection } from '@/lib/data/products';
import { useCollection } from 'react-firebase-hooks/firestore';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Package, CheckCircle2, XCircle, BarChart } from 'lucide-react';
import { getCategories } from '@/lib/data';
import { useEffect, useState } from 'react';
import { ProductCategoryChart } from './components/product-category-chart';
import { type Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminDashboard() {
  const firestore = useFirestore();
  const productsCollection = firestore ? getProductsCollection(firestore) : null;
  const [productsSnapshot, loading, error] = useCollection(productsCollection);
  const [categoriesCount, setCategoriesCount] = useState(0);

  useEffect(() => {
    async function fetchCategories() {
        const cats = await getCategories();
        setCategoriesCount(cats.length);
    }
    fetchCategories();
  }, [])

  const products: Product[] = productsSnapshot?.docs.map(doc => doc.data() as Product) ?? [];
  const totalProducts = products.length;
  const inStockProducts = products.filter(p => p.inStock).length;

  const stats = [
    {
      title: 'Total Products',
      value: loading ? '...' : totalProducts,
      icon: Package,
    },
    {
      title: 'In Stock',
      value: loading ? '...' : inStockProducts,
      icon: CheckCircle2,
    },
    {
      title: 'Out of Stock',
      value: loading ? '...' : totalProducts - inStockProducts,
      icon: XCircle,
    },
    {
      title: 'Total Categories',
      value: categoriesCount > 0 ? categoriesCount : '...',
      icon: BarChart,
    }
  ];

  return (
    <div className="grid gap-4 md:gap-8">
       <div className="grid grid-cols-2 gap-4 md:gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>Product Distribution</CardTitle>
                <CardDescription>Number of products in each category.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <Skeleton className="h-[350px] w-full" />
                ) : (
                    <ProductCategoryChart products={products} />
                )}
            </CardContent>
        </Card>

        {error && <p className="mt-4 text-sm text-destructive">Error loading product data: {error.message}</p>}
    </div>
  );
}
