'use client';

import { ProductGrid } from '@/components/products/ProductGrid';
import type { Product } from '@/lib/types';
import { productsToSeed } from '@/lib/seed-data';
import { useState, useEffect } from 'react';

export default function NecklacePage() {
    const [necklaceProducts, setNecklaceProducts] = useState<Product[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const necklaces = productsToSeed.filter(p => p.category === 'Necklaces');
        setNecklaceProducts(necklaces);
        setIsLoading(false);
    }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Necklaces</h1>
      {isLoading ? (
        <p className="text-center">Loading necklaces...</p>
      ) : necklaceProducts ? (
        <ProductGrid products={necklaceProducts} />
      ) : (
        <p className="text-center">No necklaces found.</p>
      )}
    </div>
  );
}
