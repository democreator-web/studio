'use client';

import { useState } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/products';
import { placeholderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) {
    notFound();
  }

  const productImages = product.images.map(id => placeholderImages.find(p => p.id === id)).filter(Boolean);
  const selectedImage = productImages[selectedImageIndex];

  const handleAddToCart = () => {
    addToCart(product);
    // As per guidelines, toast is for errors only.
    // A more advanced implementation might show a temporary message in the button itself.
    // For now, the cart icon updating is the primary feedback.
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="flex flex-col gap-4">
          <div className="aspect-square relative w-full rounded-lg overflow-hidden border">
            {selectedImage ? (
              <Image
                src={selectedImage.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={selectedImage.imageHint}
              />
            ) : <div className="bg-muted w-full h-full" />}
          </div>
          {productImages.length > 1 && (
            <div className="grid grid-cols-5 gap-2">
              {productImages.map((img, index) => (
                img && <button
                  key={img.id}
                  onClick={() => setSelectedImageIndex(index)}
                  className={cn(
                    "aspect-square relative rounded-md overflow-hidden border-2 transition",
                    index === selectedImageIndex ? "border-primary" : "border-transparent"
                  )}
                >
                  <Image
                    src={img.imageUrl}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    data-ai-hint={img.imageHint}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-medium text-primary">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-headline font-bold mt-1">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mt-4">${product.price.toFixed(2)}</p>
          
          <div className="mt-6 prose prose-lg max-w-none text-foreground/80">
            <p>{product.description}</p>
          </div>

          <div className="mt-8">
            <Button size="lg" className="w-full sm:w-auto" onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
