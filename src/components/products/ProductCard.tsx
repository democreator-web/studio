import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import type { Product } from '@/lib/types';
import { placeholderImages } from '@/lib/placeholder-images';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = placeholderImages.find(p => p.id === product.images[0]);
  
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <Card className="overflow-hidden h-full transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="aspect-square relative w-full overflow-hidden">
            {image ? (
                <Image
                src={image.imageUrl}
                alt={product.name}
                width={image.width}
                height={image.height}
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                data-ai-hint={image.imageHint}
                />
            ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                    No Image
                </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-medium truncate">{product.name}</h3>
            <p className="text-sm text-muted-foreground">{product.category}</p>
            <p className="text-xs text-muted-foreground mt-1">Code: {product.id}</p>
            <p className="mt-2 font-semibold text-primary">PKR {product.price.toLocaleString()}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
