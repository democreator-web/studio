'use client';

import { ProductGrid } from '@/components/products/ProductGrid';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Product } from '@/lib/types';
import { collection, query, where } from 'firebase/firestore';

export default function NecklacePage() {
  const firestore = useFirestore();
  const necklacesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'products'), where('category', '==', 'Necklaces'))
        : null,
    [firestore]
  );
  const { data: necklaceProducts, isLoading } = useCollection<Product>(necklacesQuery);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Necklaces</h1>
      {isLoading && <p>Loading necklaces...</p>}
      {necklaceProducts && <ProductGrid products={necklaceProducts} />}
    </div>
  );
}
