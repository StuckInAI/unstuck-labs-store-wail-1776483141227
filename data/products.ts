export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  details: string[];
  sizes: string[];
  color: string;
  badge?: string;
  soldOut?: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'UNSTUCK BOX LOGO TEE',
    price: 58,
    category: 'TOPS',
    description: 'The OG. Heavy 100% cotton tee with the Unstuck Labs box logo on the chest. Built for 18-hour founder days.',
    details: [
      '100% heavyweight cotton, 280gsm',
      'Screenprinted box logo in red/white',
      'Oversized unisex fit',
      'Pre-shrunk',
      'Made in Portugal',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    color: 'BLACK',
    badge: 'DROP 001',
  },
  {
    id: 2,
    name: 'PIVOT OR DIE LONGSLEEVE',
    price: 72,
    category: 'TOPS',
    description: 'Know when to hold. Know when to pivot. Know when to burn the roadmap. Longsleeve graphic tee for the decisive.',
    details: [
      '100% combed cotton, 260gsm',
      'Back graphic: PIVOT OR DIE in block type',
      'Ribbed cuffs and collar',
      'Regular fit',
      'Made in Portugal',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    color: 'BLACK',
    badge: 'DROP 001',
  },
  {
    id: 3,
    name: 'FOUNDER MODE HOODIE',
    price: 128,
    category: 'TOPS',
    description: 'Enter founder mode. Heavyweight fleece hoodie. The last hoodie you\'ll need in the trenches.',
    details: [
      '80% cotton / 20% polyester fleece, 420gsm',
      'Kangaroo pocket',
      'Metal zipper pulls',
      'Embroidered Unstuck Labs logo on chest',
      'Embroidered text on back: FOUNDER MODE ACTIVATED',
      'Made in Portugal',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    color: 'BLACK',
    badge: 'LIMITED',
  },
  {
    id: 4,
    name: 'BUILD SHIP REPEAT CAP',
    price: 48,
    category: 'ACCESSORIES',
    description: 'The only mantra that matters. 6-panel structured cap with custom embroidery.',
    details: [
      '100% cotton twill',
      'Embroidered "BUILD SHIP REPEAT" on front',
      'Unstuck Labs flag on side',
      'Adjustable snapback',
      'One size fits all',
    ],
    sizes: ['ONE SIZE'],
    color: 'BLACK/RED',
    badge: 'DROP 001',
  },
  {
    id: 5,
    name: 'NO ROADMAP CARGO PANT',
    price: 148,
    category: 'BOTTOMS',
    description: 'Navigate without a map. Heavy-duty cargo pant for founders who make the road as they walk.',
    details: [
      '100% cotton canvas',
      'Cargo pockets with snap closure',
      'Embroidered logo at hip',
      'Drawstring waist + belt loops',
      'Relaxed tapered fit',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    color: 'BLACK',
  },
  {
    id: 6,
    name: 'UNSTUCK LOGO BEANIE',
    price: 38,
    category: 'ACCESSORIES',
    description: 'Keep your head warm while your ideas burn hot. Ribbed knit beanie with embroidered box logo.',
    details: [
      '100% merino wool',
      'Embroidered box logo on cuff',
      'Double-layer cuff',
      'Slouch fit',
    ],
    sizes: ['ONE SIZE'],
    color: 'BLACK',
    badge: 'BESTSELLER',
  },
  {
    id: 7,
    name: 'FIRST CHECK CREWNECK',
    price: 108,
    category: 'TOPS',
    description: 'Remember your first check? We do. Heavyweight crewneck sweatshirt commemorating the grind.',
    details: [
      '80% cotton / 20% polyester, 400gsm',
      'Screenprinted "FIRST CHECK" graphic on back',
      'Unstuck Labs embroidered on chest',
      'Ribbed cuffs and hem',
      'Made in Portugal',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    color: 'RED',
  },
  {
    id: 8,
    name: 'DEAD EQUITY TOTE',
    price: 42,
    category: 'ACCESSORIES',
    description: 'Carry your laptop, your dreams, and probably someone else\'s pitch deck. Heavy canvas tote.',
    details: [
      'Heavy 16oz canvas',
      'Screenprinted "DEAD EQUITY" on front',
      'Inner zip pocket',
      'Reinforced handles',
      'Natural/Black colorway',
    ],
    sizes: ['ONE SIZE'],
    color: 'BLACK',
    badge: 'NEW',
  },
];
