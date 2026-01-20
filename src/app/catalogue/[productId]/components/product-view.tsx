'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { type ProductWithId } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { RequestQuoteForm } from '@/components/product/request-quote-form';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ChevronRight, ImageOff, Palette } from 'lucide-react';
import { transformGoogleDriveUrl, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { categories } from '@/lib/data';

export function ProductView({ product }: { product: ProductWithId }) {
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const productImages = (product.images || []).map(url => transformGoogleDriveUrl(url));

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);
  
  const category = categories.find(c => c.name === product.category);

  const handleThumbnailClick = (index: number) => {
    api?.scrollTo(index);
  };

  return (
    <div>
      <div className="mb-8 space-y-4">
        <Link href="/catalogue" passHref>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Catalogue
          </Button>
        </Link>
        <nav aria-label="breadcrumb">
          <ol className="flex items-center space-x-1.5 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground">Home</Link>
            </li>
            <li>
              <ChevronRight className="h-4 w-4" />
            </li>
            <li>
              <Link href="/catalogue" className="hover:text-foreground">Catalogue</Link>
            </li>
            {category && (
              <>
                <li>
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li>
                  <Link href={`/catalogue?category=${category.id}`} className="hover:text-foreground">{product.category}</Link>
                </li>
              </>
            )}
            <li>
              <ChevronRight className="h-4 w-4" />
            </li>
            <li aria-current="page" className="font-medium text-foreground truncate max-w-48 sm:max-w-md">
              {product.name}
            </li>
          </ol>
        </nav>
      </div>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div>
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
              {productImages.length > 0 ? (
                productImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden rounded-lg">
                      <CardContent className="p-0">
                        <div className="aspect-[4/3]">
                          <Image
                            src={image}
                            alt={`${product.name} - view ${index + 1}`}
                            width={800}
                            height={600}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))
              ) : (
                <CarouselItem>
                  <Card className="overflow-hidden rounded-lg">
                    <CardContent className="p-0">
                      <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                        <ImageOff className="h-24 w-24 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              )}
            </CarouselContent>
            {productImages.length > 1 && (
              <>
                <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
                <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
              </>
            )}
          </Carousel>
          
          {productImages.length > 1 && (
            <div className="mt-4 grid grid-cols-5 gap-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => handleThumbnailClick(index)}
                  className={cn(
                    'overflow-hidden rounded-md border-2 transition-all',
                    'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                    index === current ? 'border-primary' : 'border-transparent'
                  )}
                  aria-label={`View image ${index + 1}`}
                >
                  <div className="aspect-[4/3] bg-muted">
                    <Image
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      width={200}
                      height={150}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {product.category && <Badge variant="outline" className="px-3 py-1 text-sm">{product.category}</Badge>}
              {product.productType && <Badge variant="outline" className="px-3 py-1 text-sm">{product.productType}</Badge>}
              {product.productVariant && <Badge variant="outline" className="px-3 py-1 text-sm">{product.productVariant}</Badge>}
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
              {product.name}
            </h1>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Description</h2>
            <p className="text-muted-foreground">{product.description}</p>
          </div>
          
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <Palette className="h-6 w-6 text-muted-foreground" />
                <span>Available Colors</span>
              </h2>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <div
                    key={color}
                    className="flex items-center gap-2 rounded-lg border bg-background px-3 py-1.5 shadow-sm"
                  >
                    <span
                      className="h-4 w-4 rounded-full border"
                      style={{ backgroundColor: color.toLowerCase() }}
                    />
                    <span className="text-sm font-medium capitalize">{color}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            {product.inStock ? (
              <Badge className="bg-foreground text-background text-sm" variant="default">
                In Stock
              </Badge>
            ) : (
              <Badge variant="destructive" className="text-sm">
                Out of Stock
              </Badge>
            )}
          </div>
          
          {isClient ? (
            <Dialog open={isQuoteFormOpen} onOpenChange={setIsQuoteFormOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="w-full md:w-auto">
                  Request a Quote
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                  <DialogTitle>Request a Quote for {product.name}</DialogTitle>
                  <DialogDescription>
                    Fill out the form below and our team will get back to you with a personalized quote.
                  </DialogDescription>
                </DialogHeader>
                <RequestQuoteForm product={product} onSuccess={() => setIsQuoteFormOpen(false)} />
              </DialogContent>
            </Dialog>
          ) : (
            <Button size="lg" className="w-full md:w-auto" disabled>
              Request a Quote
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
