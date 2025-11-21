import { ProductGrid } from '@/components/products/ProductGrid';
import { getProductsByCategory } from '@/lib/products';

export default function WatchesPage() {
  const watchProducts = getProductsByCategory('Watches');

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Watches</h1>
      <ProductGrid products={watchProducts} />
    </div>
  );
}
