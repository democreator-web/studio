import { type placeholderImages } from "./placeholder-images";

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: 'Bracelets' | 'Watches' | 'Necklaces';
  price: number;
  images: (typeof placeholderImages)[number]['id'][];
  featured: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
