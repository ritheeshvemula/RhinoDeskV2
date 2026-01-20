'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { type ProductWithId } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/button';
import { ArrowRight, ImageOff } from 'lucide-react';
import { transformGoogleDriveUrl } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: ProductWithId;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const primaryImage = product.images?.[0] ? transformGoogleDriveUrl(product.images[0]) : undefined;
  const secondaryImage = product.images?.[1] ? transformGoogleDriveUrl(product.images[1]) : primaryImage;
  
  const imageUrl = isHovered && secondaryImage ? secondaryImage : primaryImage;

  return (
    <Link href={`/catalogue/${product.id}`} className="group">
      <Card 
        className="h-full flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardContent className="p-0">
          <div className="relative h-80 w-full bg-muted">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <ImageOff className="w-12 h-12" />
                </div>
            )}
          </div>
        </CardContent>
        <CardHeader className="flex-grow">
          <div className="flex flex-wrap items-center gap-1 mb-2">
            {product.category && <Badge variant="secondary" className="font-normal">{product.category}</Badge>}
            {product.productType && <Badge variant="outline" className="font-normal">{product.productType}</Badge>}
          </div>
          <CardTitle className="text-lg leading-snug group-hover:text-primary transition-colors">
            {product.name}
          </CardTitle>
          <CardDescription className="pt-2 line-clamp-2">{product.description}</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button variant="link" className="p-0">
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
