'use client';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const carouselImages = [
  {
    src: "https://images.unsplash.com/photo-1595932583246-8c352a8a3754?w=1200&q=80",
    alt: "A beautiful bracelet on a wrist.",
    hint: "elegant bracelet"
  },
  {
    src: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200&q=80",
    alt: "A stylish watch on a wrist.",
    hint: "stylish watch"
  },
  {
    src: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&q=80",
    alt: "A delicate necklace on a person's neck.",
    hint: "delicate necklace"
  }
];

export default function Home() {
  return (
    <div className="flex flex-col">
       <section className="w-full py-4 md:py-8">
        <div className="container mx-auto px-4">
          <Carousel
            className="w-full"
            plugins={[
              Autoplay({
                delay: 4000,
                stopOnInteraction: true,
              }),
            ]}
          >
            <CarouselContent>
              {carouselImages.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card>
                      <CardContent className="relative flex aspect-[16/7] items-center justify-center p-0 overflow-hidden rounded-lg">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover"
                          priority={index === 0}
                          data-ai-hint={image.hint}
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
          </Carousel>
        </div>
      </section>

      <section id="products" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
            Our Products
          </h2>
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">New collection coming soon!</p>
          </div>
        </div>
      </section>
    </div>
  );
}
