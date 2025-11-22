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
      'https://images.unsplash.com/photo-1580862410459-57e3c3f4a01c?w=800',
      'https://images.unsplash.com/photo-1618260216995-d29a4f4886c3?w=800',
      'https://images.unsplash.com/photo-1614285459349-47a61483c480?w=800',
    ],
    featured: true,
  },
  {
    id: '100102brc',
    name: 'White Bracelet with Pink Butterfly Charm',
    slug: 'white-bracelet-pink-butterfly-charm',
    description:
      'A delicate and charming accessory for any occasion. This bracelet features a lovely silver chain adorned with clean white beads and a beautiful pink butterfly charm that adds a whimsical touch. It is lightweight and comfortable to wear. Please note, delivery charges are PKR 200.',
    category: 'Bracelets',
    price: 250,
    images: [
      'https://images.unsplash.com/photo-1611183180535-4395637a7267?w=800'
    ],
    featured: false,
  },
];
