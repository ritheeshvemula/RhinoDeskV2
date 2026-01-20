import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

import { HeroCarousel } from '@/components/home/hero-carousel';
import { ContactForm } from '@/components/home/contact-form';
import { PopularCategories } from '@/components/home/popular-categories';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default async function Home() {
  return (
    <div className="flex flex-col">
      <section>
        <HeroCarousel />
      </section>

      <section id="categories" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <PopularCategories />
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
              Get in Touch
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              We're here to help you create the perfect workspace. Reach out to us with any questions.
            </p>
          </div>
          <div className="max-w-xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-semibold">Contact Form</CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
