import { getProducts } from '@/lib/firebase-server';
import { getCategoryById, getCategories } from '@/lib/data';
import { ProductCard } from '@/components/product/product-card';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { FilterSidebar } from './components/filter-sidebar';
import { type ProductWithId } from '@/lib/types';

type CataloguePageProps = {
  searchParams?: {
    category?: string;
    type?: string;
  };
};

async function ProductGrid({ category, subcategory }: { category?: string; subcategory?: string }) {
  const products = await getProducts({ category, subcategory });

  return (
    <>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h3 className="text-xl font-semibold">No Products Found</h3>
          <p className="text-muted-foreground mt-2">
            Try adjusting your filters or browse all products.
          </p>
        </div>
      )}
    </>
  );
}

function ProductGridSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-4">
                    <Skeleton className="h-80 w-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default async function CataloguePage({ searchParams }: CataloguePageProps) {
  const categoryId = searchParams?.category;
  const subCategoryType = searchParams?.type;

  let categoryName = 'All Products';
  if (categoryId) {
    const category = await getCategoryById(categoryId);
    if(category) {
       categoryName = category.name;
    }
  }

  const allProducts: ProductWithId[] = await getProducts();
  const categories = await getCategories();

  const counts = allProducts.reduce((acc, product) => {
    // Count by category name
    if (product.category) {
      acc.byCategoryName[product.category] = (acc.byCategoryName[product.category] || 0) + 1;
    }
    // Count by productType (which is used as 'type' in URL and 'subcategory' in getProducts)
    if (product.productType) {
      acc.bySubCategory[product.productType] = (acc.bySubCategory[product.productType] || 0) + 1;
    }
    return acc;
  }, { byCategoryName: {} as Record<string, number>, bySubCategory: {} as Record<string, number> });

  const productCounts = {
    total: allProducts.length,
    byCategory: categories.reduce((acc, cat) => {
      acc[cat.id] = counts.byCategoryName[cat.name] || 0;
      return acc;
    }, {} as Record<string, number>),
    bySubCategory: counts.bySubCategory,
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <aside className="w-full md:w-64 lg:w-72 flex-shrink-0 md:sticky md:top-24 self-start">
        <FilterSidebar productCounts={productCounts} />
      </aside>
      <main className="flex-1 min-w-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            {subCategoryType ? `${categoryName} - ${subCategoryType}` : categoryName}
          </h1>
        </div>
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductGrid category={categoryId} subcategory={subCategoryType} />
        </Suspense>
      </main>
    </div>
  );
}
