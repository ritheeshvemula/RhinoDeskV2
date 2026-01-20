'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const slides = [
  {
    id: 1,
    image: '/hero/bg1.png',
    title: 'Make a statement without saying a word.',
    subtitle: 'Own the space with a table fit for a leader.',
  },
  {
    id: 2,
    image: '/hero/bg2.jpeg',
    title: 'Comfort, style, and support.',
    subtitle: 'Chairs crafted for every space and need.',
  },
  {
    id: 3,
    image: '/hero/bg3.png',
    title: 'Smart Storage, Smarter Spaces.',
    subtitle: 'Declutter your workspace with our storage solutions.',
  },
  {
    id: 4,
    image: '/hero/bg4.png',
    title: 'Brainstorming! Planning! Presentation!',
    subtitle: 'Boards That Bring Your Ideas to Life.',
  },
  {
    id: 5,
    image: '/hero/bg5.png',
    title: 'Own The Spotlight!',
    subtitle: 'Our Crafted PLB Podium Brings Warmth and Presence to Every Stage.',
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="relative h-[600px] overflow-hidden"
      style={{ backgroundColor: '#faf9f7' }}
    >
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={cn(
              'absolute inset-0 transition-opacity duration-1000',
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            )}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#ffffffcc] to-transparent">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                <div className="max-w-2xl">
                  <h2
                    className="text-4xl lg:text-5xl font-bold mb-4 font-headline"
                    style={{ color: '#1d2530' }}
                  >
                    {slide.title}
                  </h2>
                  <p
                    className="text-xl mb-8 leading-relaxed"
                    style={{ color: '#33383dff' }}
                  >
                    {slide.subtitle}
                  </p>
                  <div className="flex space-x-4">
                    <Button asChild size="lg">
                      <Link href="/catalogue">View Catalogue</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors shadow-md bg-white/80 hover:bg-white"
      >
        <ChevronLeft className="h-6 w-6 text-gray-800" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors shadow-md bg-white/80 hover:bg-white"
      >
        <ChevronRight className="h-6 w-6 text-gray-800" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              'w-3 h-3 rounded-full transition-colors',
              index === currentSlide ? 'bg-primary' : 'bg-white/60'
            )}
          />
        ))}
      </div>
    </div>
  );
}
