import type { Product } from './types';

export const productsToSeed: Product[] = [
  {
    id: '100101wch',
    name: 'Red & Black Beaded Bracelet Watch',
    slug: 'red-black-beaded-bracelet-watch',
    description:
      'Add a touch of elegance to your wrist with this beautiful bracelet watch. It features a delicate gold-tone case and a unique strap made of vibrant red and contrasting black beads. Perfect for adding a pop of color and sophistication to any outfit, this piece is both a functional timepiece and a stylish accessory.',
    category: 'Watches',
    price: 1200,
    images: [
      'https://images.unsplash.com/photo-1594576722539-a71956a23cb7?w=800',
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
      'https://images.unsplash.com/photo-1548883526-5abc24a161d5?w=800'
    ],
    featured: true,
  },
];
