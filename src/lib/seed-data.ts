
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
      'https://images.unsplash.com/photo-1614285459349-47a61483c480?w=800',
      'https://images.unsplash.com/photo-1590927011414-29d38c914388?w=800',
      'https://images.unsplash.com/photo-1609598042998-11a575a6c382?w=800'
    ],
    featured: false,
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
      'https://images.unsplash.com/photo-1611183180535-4395637a7267?w=800',
      'https://images.unsplash.com/photo-1611183180479-7d8b58455a4e?w=800',
      'https://images.unsplash.com/photo-1588806907722-b501a45b1d4a?w=800',
      'https://images.unsplash.com/photo-1631776530917-1a82e75e7a9b?w=800',
      'https://images.unsplash.com/photo-1593022513476-c56a06a64359?w=800'
    ],
    featured: true,
  },
    {
    id: '100103nkl',
    name: 'Elegant Pearl Drop Necklace',
    slug: 'elegant-pearl-drop-necklace',
    description:
      'This classic necklace features a luminous pearl suspended from a delicate silver chain. A timeless piece that adds a touch of sophistication and grace to both casual and formal attire. The perfect accessory for any jewelry collection.',
    category: 'Necklaces',
    price: 950,
    images: [
      'https://images.unsplash.com/photo-1599335616324-1c6d33a9133a?w=800',
      'https://images.unsplash.com/photo-1588444968576-f84265112521?w=800',
      'https://images.unsplash.com/photo-1617038220359-cda297a1a995?w=800'
    ],
    featured: false,
  },
];
