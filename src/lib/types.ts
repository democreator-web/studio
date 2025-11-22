
export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: 'Bracelets' | 'Watches' | 'Necklaces';
  price: number;
  images: string[];
  featured: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
