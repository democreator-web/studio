'use client';
import { ProductGrid } from '@/components/products/ProductGrid';
import type { Product } from '@/lib/types';
import { productsToSeed } from '@/lib/seed-data';
import { useState, useEffect } from 'react';

export default function BraceletsPage() {
  const [braceletProducts, setBraceletProducts] = useState<Product[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const bracelets = productsToSeed.filter(p => p.category === 'Bracelets');
    setBraceletProducts(bracelets);
    setIsLoading(false);
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Bracelets</h1>
      {isLoading ? (
        <p className="text-center">Loading bracelets...</p>
      ) : braceletProducts ? (
        <ProductGrid products={braceletProducts} />
      ) : (
        <p className="text-center">No bracelets found.</p>
      )}
    </div>
  );
}
