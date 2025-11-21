import type { Product } from './types';

const products: Product[] = [
  {
    id: 'B001',
    slug: 'silver-charm-bracelet',
    name: 'Silver Charm Bracelet',
    description: 'A beautiful silver charm bracelet, perfect for any occasion. Intricately designed with a polished finish, this piece is a timeless addition to your collection. Comes with a variety of charms that can be personalized.',
    category: 'Bracelets',
    price: 125.00,
    images: ['bracelet-1a', 'bracelet-1b'],
    featured: true,
  },
  {
    id: 'B002',
    slug: 'leather-wrap-bracelet',
    name: 'Leather Wrap Bracelet',
    description: 'A stylish and rustic leather wrap bracelet that adds a touch of bohemian flair to any outfit. Made from genuine, soft leather for a comfortable fit.',
    category: 'Bracelets',
    price: 75.00,
    images: ['bracelet-2a', 'bracelet-2b'],
    featured: false,
  },
  {
    id: 'B003',
    slug: 'celestial-beaded-bracelet',
    name: 'Celestial Beaded Bracelet',
    description: 'Handcrafted with celestial-themed beads and natural stones, this bracelet is designed to bring a piece of the cosmos to your wrist. Each bead is unique.',
    category: 'Bracelets',
    price: 90.00,
    images: ['bracelet-3a'],
    featured: false,
  },
  {
    id: 'W001',
    slug: 'classic-gold-watch',
    name: 'Classic Gold Watch',
    description: 'An emblem of sophistication, this classic gold watch features a pristine white face and a timeless design. Perfect for formal events and everyday elegance.',
    category: 'Watches',
    price: 450.00,
    images: ['watch-1a', 'watch-1b'],
    featured: true,
  },
  {
    id: 'W002',
    slug: 'modern-minimalist-watch',
    name: 'Modern Minimalist Watch',
    description: 'Sleek, modern, and understated. This minimalist watch boasts a clean black face without numerals, set in a slim stainless steel case. For the contemporary individual.',
    category: 'Watches',
    price: 280.00,
    images: ['watch-2a'],
    featured: false,
  },
  {
    id: 'W003',
    slug: 'sports-chronograph-watch',
    name: 'Sports Chronograph Watch',
    description: 'Built for performance and style, this sports chronograph features multiple sub-dials, a durable silicone strap, and water resistance up to 100 meters. Ready for any adventure.',
    category: 'Watches',
    price: 320.00,
    images: ['watch-3a'],
    featured: true,
  },
  {
    id: 'N001',
    slug: 'pearl-strand-necklace',
    name: 'Pearl Strand Necklace',
    description: 'A single strand of luminous, hand-selected pearls. This necklace is the epitome of classic grace and can be passed down through generations.',
    category: 'Necklaces',
    price: 600.00,
    images: ['necklace-1a'],
    featured: false,
  },
  {
    id: 'N002',
    slug: 'diamond-solitaire-pendant',
    name: 'Diamond Solitaire Pendant',
    description: 'A breathtaking solitaire diamond suspended from a delicate gold chain. This pendant captures the light from every angle, making it a stunning centerpiece.',
    category: 'Necklaces',
    price: 1200.00,
    images: ['necklace-2a', 'necklace-2b'],
    featured: true,
  },
  {
    id: 'N003',
    slug: 'layered-gold-chains',
    name: 'Layered Gold Chains',
    description: 'A set of three distinct yet complementary gold chains, designed to be worn together for a chic, layered look. Effortlessly stylish and versatile.',
    category: 'Necklaces',
    price: 250.00,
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
