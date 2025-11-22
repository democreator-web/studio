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
      'https://storage.googleapis.com/aai-web-samples/watch-red-beaded-bracelet.png',
      'https://i.ibb.co/wMmFw32/Screenshot-2024-07-22-162002.png',
      'https://i.ibb.co/6y4K0x1/d-o-com-au-T-k-Im-G-LcU-unsplash.jpg'
    ],
    featured: true,
  },
];
