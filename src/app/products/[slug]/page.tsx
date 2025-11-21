'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/products';
import { placeholderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Reviews } from '@/components/products/Reviews';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) {
    notFound();
  }

  const productImages = product.images.map(id => placeholderImages.find(p => p.id === id)).filter(Boolean);
  const selectedImage = productImages[selectedImageIndex];

  const handleOrderNow = () => {
    const message = `Hello, I'm interested in ordering the following product:\n\nTitle: ${product.name}\nCode: ${product.id}\nPrice: PKR ${product.price.toLocaleString()}`;
    const whatsappUrl = `https://wa.me/923467693437?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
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
                width={selectedImage.width}
                height={selectedImage.height}
                className="object-cover w-full h-full"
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
                    width={img.width}
                    height={img.height}
                    className="object-cover w-full h-full"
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
          <p className="text-sm text-muted-foreground mt-2">Code: {product.id}</p>
          <p className="text-3xl font-bold text-primary mt-4">PKR {product.price.toLocaleString()}</p>
          
          <div className="mt-6 prose prose-lg max-w-none text-foreground/80">
            <p>{product.description}</p>
          </div>

          <div className="mt-8">
            <Button size="lg" className="w-full sm:w-auto" onClick={handleOrderNow}>
              Order Now via WhatsApp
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
