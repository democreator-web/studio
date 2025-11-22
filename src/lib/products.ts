import type { Product } from './types';

const products: Product[] = [
  {
    id: "100101wch",
    name: "Red & Black Beaded Bracelet Watch",
    slug: "red-black-beaded-bracelet-watch",
    description: "Add a touch of elegance to your wrist with this beautiful bracelet watch. It features a delicate gold-tone case and a unique strap made of vibrant red and contrasting black beads. Perfect for adding a pop of color and sophistication to any outfit, this piece is both a functional timepiece and a stylish accessory.",
    category: 'Watches',
    price: 1200,
    images: ["watch-red-beaded-1", "watch-red-beaded-2"],
    featured: true
  }
];

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter(p => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
