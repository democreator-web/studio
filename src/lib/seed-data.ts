
import type { Product } from './types';

export const productsToSeed: Product[] = [
  {
    id: '100101wch',
    name: 'Red & Black Beaded Bracelet Watch',
    slug: 'red-black-beaded-watch',
    description: 'A stylish watch featuring a unique red and black beaded bracelet. <a href="https://ibb.co/WvVYB1jV" target="_blank" rel="noopener noreferrer">view here this watch</a>',
    category: 'Watches',
    price: 200,
    images: [
      'https://storage.googleapis.com/aai-web-samples/watch-red-beaded-bracelet.png',
      'https://i.ibb.co/wMmFw32/Screenshot-2024-07-22-162002.png'
    ],
    featured: true,
  },
  {
    id: '100202brc',
    name: 'White Beads Bracelet with Teddy Bear Charm',
    slug: 'white-beads-teddy-bracelet',
    description: 'An elegant white beaded bracelet featuring a cute teddy bear charm.',
    category: 'Bracelets',
    price: 150,
    images: [
      'https://images.unsplash.com/photo-1611652033959-9a1b1e9b7a4c?w=600&q=80'
    ],
    featured: true,
  },
  {
    id: '100301wch',
    name: 'Girl Watch with Red Butterfly Charm Bracelet',
    slug: 'girl-watch-red-butterfly-bracelet',
    description: 'A beautiful red color girl watch with a charming butterfly bracelet. Perfect for any occasion. Delivery charges: PKR 250.',
    category: 'Watches',
    price: 1200,
    images: [
      'https://picsum.photos/seed/101/600/600'
    ],
    featured: false,
  }
];
