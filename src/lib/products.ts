import type { Product } from './types';

const products: Product[] = [
  {
    id: 'B001',
    slug: 'silver-charm-bracelet',
    name: 'Girls Silver Charm Bracelet',
    description: 'A beautiful silver charm bracelet, perfect for any young girl. Intricately designed with a polished finish, this piece is a timeless addition to her jewelry collection. Comes with a variety of fun and cute charms.',
    category: 'Bracelets',
    price: 3500,
    images: ['bracelet-1a', 'bracelet-1b'],
    featured: true,
  },
  {
    id: 'B002',
    slug: 'leather-wrap-bracelet',
    name: 'Girls Leather Wrap Bracelet',
    description: 'A stylish and rustic leather wrap bracelet that adds a touch of bohemian flair to any girl\'s outfit. Made from genuine, soft leather for a comfortable fit.',
    category: 'Bracelets',
    price: 2500,
    images: ['bracelet-2a', 'bracelet-2b'],
    featured: false,
  },
  {
    id: 'B003',
    slug: 'celestial-beaded-bracelet',
    name: 'Girls Celestial Beaded Bracelet',
    description: 'Handcrafted with celestial-themed beads, this bracelet is designed to bring a piece of the cosmos to a young girl\'s wrist. Each bead is unique and magical.',
    category: 'Bracelets',
    price: 2800,
    images: ['bracelet-3a'],
    featured: false,
  },
  {
    id: 'W001',
    slug: 'pretty-in-pink-watch',
    name: 'Pretty in Pink Watch',
    description: 'A beautiful watch for girls, featuring a charming pink strap and an easy-to-read dial. It\'s the perfect blend of fun and function for any young fashionista.',
    category: 'Watches',
    price: 5500,
    images: ['watch-1a', 'watch-1b'],
    featured: true,
  },
  {
    id: 'W002',
    slug: 'pastel-dream-watch',
    name: 'Pastel Dream Watch',
    description: 'With its soft pastel-colored strap and minimalist design, this watch is a dreamy accessory for any girl. It\'s stylish, comfortable, and perfect for everyday wear.',
    category: 'Watches',
    price: 4800,
    images: ['watch-2a'],
    featured: false,
  },
  {
    id: 'W003',
    slug: 'rainbow-digital-watch',
    name: 'Rainbow Digital Watch',
    description: 'Brighten up her day with this fun and colorful rainbow digital watch. It\'s durable, easy to use, and features a vibrant design that she\'ll love to show off.',
    category: 'Watches',
    price: 4200,
    images: ['watch-3a'],
    featured: true,
  },
  {
    id: 'N001',
    slug: 'delicate-pearl-necklace',
    name: 'Delicate Pearl Necklace for Girls',
    description: 'A single strand of luminous pearls, perfectly sized for a young lady. This necklace is the epitome of classic grace and makes a wonderful gift.',
    category: 'Necklaces',
    price: 9500,
    images: ['necklace-1a'],
    featured: false,
  },
  {
    id: 'N002',
    slug: 'birthstone-pendant-necklace',
    name: 'Girls Birthstone Pendant',
    description: 'A beautiful and personal birthstone pendant suspended from a delicate silver chain. A meaningful and stunning centerpiece for any girl.',
    category: 'Necklaces',
    price: 15000,
    images: ['necklace-2a', 'necklace-2b'],
    featured: true,
  },
  {
    id: 'N003',
    slug: 'layered-gold-chains',
    name: 'Girls Layered Gold Chains',
    description: 'A set of two distinct yet complementary gold chains, designed for a chic, layered look. Effortlessly stylish and versatile for the fashionable young girl.',
    category: 'Necklaces',
    price: 7500,
    images: ['necklace-3a'],
    featured: false,
  },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter(p => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
