'use client';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { Product } from '@/lib/types';
import { collection, query, where } from 'firebase/firestore';

export default function BraceletsPage() {
  const firestore = useFirestore();
  const braceletsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'products'), where('category', '==', 'Bracelets'))
        : null,
    [firestore]
  );
  const { data: braceletProducts, isLoading } = useCollection<Product>(braceletsQuery);


  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Bracelets</h1>
      {isLoading && <p>Loading bracelets...</p>}
      {braceletProducts && <ProductGrid products={braceletProducts} />}
    </div>
  );
}
