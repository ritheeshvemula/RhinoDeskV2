'use client';

import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCategories } from '@/lib/data';
import { type Category } from '@/lib/types';

const localCategories = [
  {
    id: 'office-chairs',
    name: 'Office Chairs',
    image: '/pc/bgchair.png',
    layout: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'tables',
    name: 'Tables',
    image: '/pc/table.png',
    layout: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'storage-systems',
    name: 'Storage Systems',
    image: '/pc/bgstorage.png',
    layout: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'boards',
    name: 'Boards',
    image: '/pc/board.png',
    layout: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'podiums',
    name: 'Podiums',
    image: '/pc/bgpodium.png',
    layout: 'md:col-span-1 md:row-span-1',
  },
];

export const PopularCategories = () => {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    async function loadCategories() {
      const fetchedCategories = await getCategories();
      // We only show the first 5 categories in the bento grid
      setCategories(fetchedCategories.slice(0, 5));
    }
    loadCategories();
  }, []);

  const getCategoryImage = (categoryId: string) => {
    const local = localCategories.find(c => c.id === categoryId);
    return local?.image || '/placeholder.svg';
  }

  const getCategoryLayout = (categoryId: string) => {
    const local = localCategories.find(c => c.id === categoryId);
    return local?.layout || '';
  }

  return (
    <>
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight sm:text-4xl font-headline">
          Popular Categories
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Experience our finest office furniture collections, tailored to elevate modern workplaces with tables, chairs and storage solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]">
        {categories.map((category) => (
          <Card
            key={category.id}
            className={`group relative overflow-hidden rounded-lg shadow-sm cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${getCategoryLayout(category.id)}`}
            onClick={() => router.push(`/catalogue?category=${category.id}`)}
          >
            <div className="absolute inset-0">
              <Image
                src={getCategoryImage(category.id)}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={category.id.replace(/-/g, ' ')}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="relative h-full flex flex-col justify-end p-6 text-white">
              <h3 className="text-xl font-semibold">{category.name}</h3>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
};
