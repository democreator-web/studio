
import type { Product } from './types';

export const productsToSeed: Product[] = [
  {
    id: '100101wch',
    name: 'Red & Black Beaded Bracelet Watch',
    slug: 'red-black-beaded-bracelet-watch',
    description:
      'Add a touch of elegance to your wrist with this beautiful bracelet watch. It features a delicate gold-tone case and a unique strap made of vibrant red and contrasting black beads. Perfect for adding a pop of color and sophistication to any outfit, this piece is both a functional timepiece and a stylish accessory. <br/> <a href="https://ibb.co/WvVYB1jV" target="_blank" rel="noopener noreferrer" style="color: blue; text-decoration: underline;">view here this watch</a>',
    category: 'Watches',
    price: 1200,
    images: [
      'https://i.ibb.co/bJCgjq1/1763690595660.jpg',
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
      'https://images.unsplash.com/photo-1542496658-60b6a5a239c3?w=800',
      'https://images.unsplash.com/photo-1609598042998-11a575a6c382?w=800',
      'https://images.unsplash.com/photo-1614285459349-47a61483c480?w=800'
    ],
    featured: false,
  },
  {
    id: '100202brc',
    name: 'White Beads Bracelet with Teddy Bear Charm',
    slug: 'white-beads-bracelet-with-teddy-bear-charm',
    description: "A charming and playful accessory, this bracelet features beautiful white beads and an adorable teddy bear charm. It's a perfect gift or a lovely treat for yourself. Lightweight and easy to wear.",
    category: 'Bracelets',
    price: 150,
    images: [
      'https://images.unsplash.com/photo-1611652022417-a551155e9c1e?w=800',
      'https://images.unsplash.com/photo-1581059994998-6031b2c45e58?w=800',
      'https://images.unsplash.com/photo-1618245424849-5d2aa31464c8?w=800'
    ],
    featured: true,
  },
];
