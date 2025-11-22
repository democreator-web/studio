'use client';
import { ProductGrid } from '@/components/products/ProductGrid';
import type { Product } from '@/lib/types';
import { productsToSeed } from '@/lib/seed-data';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('query') || '';
  
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    if (query) {
      const results = productsToSeed.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.id.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(results);
    } else {
      setFilteredProducts([]);
    }
    setIsLoading(false);
  }, [query]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">Search Results</h1>
        {query ? (
          <p className="text-lg text-muted-foreground mt-2">
            {filteredProducts?.length || 0} results for <span className="font-semibold text-foreground">"{query}"</span>
          </p>
        ) : (
          <p className="text-lg text-muted-foreground mt-2">
            Please enter a search term to see results.
          </p>
        )}
      </div>

      {isLoading && <p className="text-center">Loading products...</p>}
      {query ? (
        filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <p className="text-center text-muted-foreground">No products found for your search.</p>
        )
      ) : null}
    </div>
  );
}
