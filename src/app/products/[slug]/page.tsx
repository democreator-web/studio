'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Reviews } from '@/components/products/Reviews';
import type { Product } from '@/lib/types';
import { productsToSeed } from '@/lib/seed-data';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { Plus } from 'lucide-react';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { addToCart } = useCart();
  const { toast } = useToast();
  
  const product = productsToSeed.find(p => p.slug === slug);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your shopping cart.`,
    });
  };

  const productImages = product.images || [];
  const selectedImage = productImages[selectedImageIndex];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="flex flex-col gap-4">
          <div className="aspect-square relative w-full rounded-lg overflow-hidden border">
            {selectedImage ? (
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                className="object-cover w-full h-full"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : <div className="bg-muted w-full h-full" />}
          </div>
          {productImages.length > 1 && (
            <div className="grid grid-cols-5 gap-2">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={cn(
                    "aspect-square relative rounded-md overflow-hidden border-2 transition",
                    index === selectedImageIndex ? "border-primary" : "border-transparent"
                  )}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    fill
                    className="object-cover w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-medium text-primary">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-headline font-bold mt-1">{product.name}</h1>
          <p className="text-sm text-muted-foreground mt-2">Code: {product.id}</p>
          <p className="text-3xl font-bold text-primary mt-4">PKR {product.price.toLocaleString()}</p>
          
          <div
            className="mt-6 prose prose-lg max-w-none text-foreground/80"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />

          <div className="mt-8">
            <Button size="lg" className="w-full sm:w-auto" onClick={handleAddToCart}>
              <Plus className="mr-2 h-4 w-4" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-16">
        <Reviews productId={product.id} />
      </div>
    </div>
  );
}
