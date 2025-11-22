'use client';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useCollection, useFirestore } from '@/firebase';
import type { Product } from '@/lib/types';
import { collection } from 'firebase/firestore';
import { useSearchParams } from 'next/navigation';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('query') || '';
  const firestore = useFirestore();
  const productsCollection = useCollection<Product>(
    firestore ? collection(firestore, 'products') : null
  );

  const filteredProducts = productsCollection.data?.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.description.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase()) ||
    product.id.toLowerCase().includes(query.toLowerCase())
  );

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

      {productsCollection.isLoading && <p>Loading products...</p>}
      {query && filteredProducts && <ProductGrid products={filteredProducts} />}
    </div>
  );
}
