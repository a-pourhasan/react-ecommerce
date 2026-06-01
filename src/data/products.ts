import type { Product, ProductCategory } from '@/types/product'

export const categories: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'fashion', label: 'Fashion' },
  { value: 'home', label: 'Home' },
  { value: 'sports', label: 'Sports' },
]

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones Pro',
    description: 'Noise-cancelling over-ear headphones with 40h battery.',
    longDescription:
      'Premium wireless headphones with active noise cancellation, multipoint Bluetooth, and a foldable design. Includes USB-C fast charging and a hard case.',
    price: 149,
    category: 'electronics',
    image: '🎧',
    rating: 4.8,
    reviews: 324,
    inStock: true,
    tags: ['audio', 'bluetooth'],
  },
  {
    id: '2',
    name: 'Minimalist Watch',
    description: 'Sapphire glass, leather strap, water resistant 50m.',
    longDescription:
      'Japanese quartz movement with a clean dial and scratch-resistant sapphire crystal. Interchangeable 20mm straps included.',
    price: 189,
    category: 'fashion',
    image: '⌚',
    rating: 4.6,
    reviews: 156,
    inStock: true,
    tags: ['accessories'],
  },
  {
    id: '3',
    name: 'Ceramic Coffee Set',
    description: 'Hand-glazed mugs and pour-over dripper set.',
    longDescription:
      'Four-stackable mugs and a ceramic V60-style dripper. Microwave and dishwasher safe. Each piece is uniquely glazed.',
    price: 58,
    category: 'home',
    image: '☕',
    rating: 4.9,
    reviews: 89,
    inStock: true,
    tags: ['kitchen'],
  },
  {
    id: '4',
    name: 'Running Shoes Air',
    description: 'Lightweight mesh upper with responsive foam sole.',
    longDescription:
      'Engineered for daily training with breathable mesh, reinforced heel counter, and a carbon-infused plate for energy return.',
    price: 129,
    category: 'sports',
    image: '👟',
    rating: 4.5,
    reviews: 412,
    inStock: true,
    tags: ['running'],
  },
  {
    id: '5',
    name: '4K Webcam Stream',
    description: 'Auto-focus webcam with built-in ring light.',
    longDescription:
      '4K30 / 1080p60 streaming camera with HDR, dual microphones, and adjustable ring light. Works with all major platforms.',
    price: 99,
    category: 'electronics',
    image: '📷',
    rating: 4.4,
    reviews: 201,
    inStock: false,
    tags: ['streaming'],
  },
  {
    id: '6',
    name: 'Linen Summer Shirt',
    description: 'Relaxed fit, breathable European linen.',
    longDescription:
      'Pre-washed linen shirt with mother-of-pearl buttons. Gets softer with every wash. Available fit runs true to size.',
    price: 79,
    category: 'fashion',
    image: '👔',
    rating: 4.7,
    reviews: 67,
    inStock: true,
    tags: ['clothing'],
  },
  {
    id: '7',
    name: 'Smart Desk Lamp',
    description: 'App-controlled dimming and color temperature.',
    longDescription:
      'LED desk lamp with 2700K–6500K range, scheduling, and voice assistant support. USB-A charging port in the base.',
    price: 65,
    category: 'home',
    image: '💡',
    rating: 4.3,
    reviews: 118,
    inStock: true,
    tags: ['lighting'],
  },
  {
    id: '8',
    name: 'Yoga Mat Pro',
    description: '6mm natural rubber, non-slip texture.',
    longDescription:
      'Eco-friendly mat with alignment lines and a carrying strap. Sweat-grip surface suitable for hot yoga.',
    price: 45,
    category: 'sports',
    image: '🧘',
    rating: 4.8,
    reviews: 233,
    inStock: true,
    tags: ['fitness'],
  },
  {
    id: '9',
    name: 'Mechanical Keyboard',
    description: 'Hot-swappable switches, RGB backlight.',
    longDescription:
      '75% layout keyboard with gasket mount, PBT keycaps, and QMK/VIA support. Includes USB-C coiled cable.',
    price: 159,
    category: 'electronics',
    image: '⌨️',
    rating: 4.9,
    reviews: 278,
    inStock: true,
    tags: ['gaming'],
  },
  {
    id: '10',
    name: 'Wool Throw Blanket',
    description: 'Merino blend, soft and warm for all seasons.',
    longDescription:
      'Throwsized blanket in a herringbone weave. Machine washable on gentle cycle. OEKO-TEX certified dyes.',
    price: 89,
    category: 'home',
    image: '🛋️',
    rating: 4.6,
    reviews: 44,
    inStock: true,
    tags: ['decor'],
  },
  {
    id: '11',
    name: 'Polarized Sunglasses',
    description: 'UV400 protection, titanium frame.',
    longDescription:
      'Lightweight aviator-style sunglasses with polarized lenses and anti-reflective coating. Includes hard case.',
    price: 120,
    category: 'fashion',
    image: '🕶️',
    rating: 4.5,
    reviews: 92,
    inStock: true,
    tags: ['accessories'],
  },
  {
    id: '12',
    name: 'Resistance Bands Set',
    description: 'Five levels, door anchor and handles included.',
    longDescription:
      'Natural latex bands from light to extra heavy. Ideal for home workouts, physiotherapy, and travel.',
    price: 32,
    category: 'sports',
    image: '💪',
    rating: 4.4,
    reviews: 187,
    inStock: true,
    tags: ['fitness'],
  },
]

export const PRICE_MAX = Math.max(...products.map((p) => p.price))

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
