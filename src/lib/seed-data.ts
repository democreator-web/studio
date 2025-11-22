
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
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
      'https://images.unsplash.com/photo-1542496658-60b6a5a239c3?w=800',
      'https://images.unsplash.com/photo-1609598042998-11a575a6c382?w=800',
      'https://images.unsplash.com/photo-1614285459349-47a61483c480?w=800'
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
    id: '100202brc',
    name: 'White Beads Bracelet with Teddy Bear Charm',
    slug: 'white-beads-bracelet-with-teddy-bear-charm',
    description: "A charming and playful accessory, this bracelet features beautiful white beads and an adorable teddy bear charm. It's a perfect gift or a lovely treat for yourself. Lightweight and easy to wear.",
    category: 'Bracelets',
    price: 150,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800'
    ],
    featured: true,
  },
];
