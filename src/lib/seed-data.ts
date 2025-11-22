
import type { Product } from './types';

export const productsToSeed: Product[] = [
  {
    id: '100301wch',
    name: 'Girl Watch with Red Butterfly Charm Bracelet',
    slug: 'girl-watch-red-butterfly-bracelet',
    description: 'A beautiful red color girl watch with a charming butterfly bracelet. Perfect for any occasion. Delivery charges: PKR 250.<br/><a href="https://ibb.co/WvVYB1JV" target="_blank" rel="noopener noreferrer">view this watch here</a><br/><a href="https://ibb.co/HpHfWBwD" target="_blank" rel="noopener noreferrer">view this watch here</a><br/><a href="https://ibb.co/My0trsFc" target="_blank" rel="noopener noreferrer">view this watch here</a><br/><a href="https://ibb.co/My0trsFc" target="_blank" rel="noopener noreferrer">view this watch here</a><br/><a href="https://ibb.co/XZT32JXx" target="_blank" rel="noopener noreferrer">view this watch here</a>',
    category: 'Watches',
    price: 1200,
    images: [
      'https://picsum.photos/seed/101/600/600'
    ],
    featured: false,
  },
  {
    id: '100201brc',
    name: 'White Beads Bracelet with Butterfly Charm',
    slug: 'white-beads-butterfly-bracelet',
    description: 'A beautiful white beads bracelet with a butterfly charm and golden color chain.<br/><a href="https://ibb.co/1Y3mjt2g" target="_blank" rel="noopener noreferrer">watch this product here</a>',
    category: 'Bracelets',
    price: 200,
    images: [
      'https://picsum.photos/seed/102/600/600'
    ],
    featured: false,
  }
];
