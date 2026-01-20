'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { type Category } from '@/lib/types';
import { getCategories } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

function FilterLink({
  href,
  label,
  isActive,
  isSub,
  count,
}: {
  href: string;
  label: string;
  isActive: boolean;
  isSub?: boolean;
  count?: number;
}) {
  return (
    <a
      href={href}
      className={cn(
        'flex items-center justify-between gap-2 rounded-md py-2 text-sm font-medium transition-colors group',
        isSub ? 'pr-4 pl-6' : 'px-4',
        isActive
          ? 'bg-primary text-primary-foreground'
          : 'hover:bg-accent hover:text-accent-foreground'
      )}
    >
      <span className="flex-1 truncate flex items-center gap-2">
        {isSub && <span className="text-muted-foreground">-</span>}
        <span>{label}</span>
      </span>
      {count !== undefined && count > 0 && (
        <span
          className={cn(
            'rounded-md px-1.5 py-0.5 text-xs font-mono',
            isActive
              ? 'bg-primary-foreground/10 text-primary-foreground'
              : 'bg-muted text-muted-foreground group-hover:bg-background'
          )}
        >
          {count}
        </span>
      )}
    </a>
  );
}

export function FilterSidebar({ productCounts }: { productCounts: { total: number, byCategory: Record<string, number>, bySubCategory: Record<string, number> } }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get('category');
  const activeSubCategory = searchParams.get('type');

  useEffect(() => {
    async function loadCategories() {
      try {
        const fetchedCategories = await getCategories();
        setCategories(fetchedCategories);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    }
    loadCategories();
  }, []);

  const createQueryString = useCallback(
    (params: Record<string, string | null>) => {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(params)) {
        if (value === null) {
          newSearchParams.delete(key);
        } else {
          newSearchParams.set(key, value);
        }
      }
      return newSearchParams.toString();
    },
    [searchParams]
  );
  
  const getSubcategoryGroupCount = (product: Category['products'][0]) => {
      if (!product.types) return productCounts.bySubCategory[product.name] ?? 0;
      return product.types.reduce((sum, type) => sum + (productCounts.bySubCategory[type] ?? 0), 0);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Categories</CardTitle>
      </CardHeader>
      <CardContent className="p-2">
        <nav className="space-y-1">
          {loading ? (
            <div className="space-y-3 px-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ) : (
            <>
              <FilterLink
                href="/catalogue"
                label="All Products"
                isActive={!activeCategory}
                count={productCounts.total}
              />
              <Accordion type="multiple" defaultValue={activeCategory ? [activeCategory] : []} className="w-full">
                {categories.map((category) => (
                  <AccordionItem key={category.id} value={category.id}>
                    <AccordionTrigger
                      className={cn(
                        "px-4 py-2 text-sm font-medium hover:no-underline hover:bg-accent hover:text-accent-foreground rounded-md group",
                        activeCategory === category.id && !activeSubCategory ? 'bg-primary text-primary-foreground' : ''
                      )}
                      onClick={() => router.push(`${pathname}?${createQueryString({ category: category.id, type: null })}`)}
                    >
                      <span className="flex-1 text-left flex items-center">
                        {category.name}
                        {(productCounts.byCategory[category.id] ?? 0) > 0 && (
                          <span
                            className={cn(
                              'ml-2 rounded-md px-1.5 py-0.5 text-xs font-mono',
                              activeCategory === category.id && !activeSubCategory
                                ? 'bg-primary-foreground/10 text-primary-foreground'
                                : 'bg-muted text-muted-foreground group-hover:bg-background'
                            )}
                          >
                            {productCounts.byCategory[category.id] ?? 0}
                          </span>
                        )}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pt-1">
                      <nav className="space-y-1">
                        {category.products.map((product) => (
                          product.types ? (
                             <div key={product.name}>
                               <p className="px-6 py-2 text-xs font-semibold text-muted-foreground flex justify-between items-center">
                                 <span>{product.name}</span>
                                 {getSubcategoryGroupCount(product) > 0 && <span className="rounded-md px-1.5 py-0.5 text-xs font-mono bg-muted text-muted-foreground">
                                    {getSubcategoryGroupCount(product)}
                                 </span>}
                               </p>
                               <div className="pl-4">
                                {product.types.map(type => (
                                  <FilterLink
                                    key={type}
                                    href={`${pathname}?${createQueryString({ category: category.id, type: type })}`}
                                    label={type}
                                    isActive={activeSubCategory === type}
                                    isSub
                                    count={productCounts.bySubCategory[type] ?? 0}
                                  />
                                ))}
                               </div>
                             </div>
                          ) : (
                            <FilterLink
                              key={product.name}
                              href={`${pathname}?${createQueryString({ category: category.id, type: product.name })}`}
                              label={product.name}
                              isActive={activeSubCategory === product.name}
                              isSub
                              count={productCounts.bySubCategory[product.name] ?? 0}
                            />
                          )
                        ))}
                      </nav>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </>
          )}
        </nav>
      </CardContent>
    </Card>
  );
}
