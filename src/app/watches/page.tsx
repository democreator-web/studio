'use client';

import { ProductGrid } from '@/components/products/ProductGrid';
import type { Product } from '@/lib/types';
import { productsToSeed } from '@/lib/seed-data';
import { useState, useEffect } from 'react';

export default function WatchesPage() {
  const [watchProducts, setWatchProducts] = useState<Product[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const watches = productsToSeed.filter(p => p.category === 'Watches');
    setWatchProducts(watches);
    setIsLoading(false);
  }, []);


  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Watches</h1>
      {isLoading ? (
        <p className="text-center">Loading watches...</p>
      ) : watchProducts ? (
        <ProductGrid products={watchProducts} />
      ) : (
        <p className="text-center">No watches found.</p>
      )}
    </div>
  );
}
