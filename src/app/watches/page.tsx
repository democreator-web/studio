'use client';

import { ProductGrid } from '@/components/products/ProductGrid';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Product } from '@/lib/types';
import { collection, query, where } from 'firebase/firestore';

export default function WatchesPage() {
  const firestore = useFirestore();
  const watchesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'products'), where('category', '==', 'Watches'))
        : null,
    [firestore]
  );
  const { data: watchProducts, isLoading } = useCollection<Product>(watchesQuery);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Watches</h1>
      {isLoading && <p>Loading watches...</p>}
      {watchProducts && <ProductGrid products={watchProducts} />}
    </div>
  );
}
