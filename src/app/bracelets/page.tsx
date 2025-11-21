import { ProductGrid } from '@/components/products/ProductGrid';
import { getProductsByCategory } from '@/lib/products';

export default function BraceletsPage() {
  const braceletProducts = getProductsByCategory('Bracelets');

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">Bracelets</h1>
      <ProductGrid products={braceletProducts} />
    </div>
  );
}
