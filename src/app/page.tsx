'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductGrid } from '@/components/products/ProductGrid';
import { placeholderImages } from '@/lib/placeholder-images';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { useMemoFirebase } from '@/firebase/provider';

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === 'hero');
  const firestore = useFirestore();

  const featuredQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'products'), where('featured', '==', true))
        : null,
    [firestore]
  );

  const { data: featuredProducts, isLoading } = useCollection<Product>(featuredQuery);

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-2xl px-4 text-white">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-shadow-lg">
            Elegance Redefined
          </h1>
          <p className="mt-4 text-lg md:text-xl font-body">
            Discover our exclusive collection of handcrafted jewelry.
          </p>
          <Button asChild size="lg" className="mt-8 font-bold">
            <Link href="/#featured">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section id="featured" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
            Featured Products
          </h2>
          {isLoading && <p className="text-center">Loading featured products...</p>}
          {featuredProducts && <ProductGrid products={featuredProducts} />}
        </div>
      </section>
    </div>
  );
}
