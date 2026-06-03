export type LocationId = 'bali' | 'chiang-mai';

export type ProductCategory =
  | 'desk'
  | 'chair'
  | 'monitor'
  | 'lighting'
  | 'audio'
  | 'storage'
  | 'plant';

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  pricePerDay: number;
  accent: string;
  material: string;
  description: string;
  locations: LocationId[];
};

export type CartLine = Product & {
  quantity: number;
};

export const locations: Record<
  LocationId,
  {
    id: LocationId;
    label: string;
    country: string;
    video: string;
    poster: string;
    deliveryNote: string;
  }
> = {
  bali: {
    id: 'bali',
    label: 'Bali',
    country: 'Indonesia',
    video: '/videos/bali-hero.mp4',
    poster: '/videos/bali-hero.jpg',
    deliveryNote: 'Same-Day Setup For Canggu, Seminyak, Ubud, And Sanur.',
  },
  'chiang-mai': {
    id: 'chiang-mai',
    label: 'Chiang Mai',
    country: 'Thailand',
    video: '/videos/chiang-mai-hero.mp4',
    poster: '/videos/chiang-mai-hero.jpg',
    deliveryNote: 'Scheduled Setup Across Nimman, Old City, Hang Dong, And Santitham.',
  },
};

export const catalog: Product[] = [
  {
    id: 'atlas-desk',
    name: 'Atlas Standing Desk',
    category: 'desk',
    pricePerDay: 18,
    accent: '#b99155',
    material: 'Oak top, matte black frame',
    description: 'Height-adjustable desk for focused long-form work.',
    locations: ['bali', 'chiang-mai'],
  },
  {
    id: 'terra-desk',
    name: 'Terra Compact Desk',
    category: 'desk',
    pricePerDay: 12,
    accent: '#9a6f45',
    material: 'Walnut veneer',
    description: 'Compact premium desk for apartment and villa corners.',
    locations: ['bali', 'chiang-mai'],
  },
  {
    id: 'aeron-chair',
    name: 'Aeron Task Chair',
    category: 'chair',
    pricePerDay: 15,
    accent: '#64748b',
    material: 'Mesh, graphite base',
    description: 'Ergonomic chair with breathable support.',
    locations: ['bali', 'chiang-mai'],
  },
  {
    id: 'nomad-chair',
    name: 'Nomad Lounge Chair',
    category: 'chair',
    pricePerDay: 10,
    accent: '#7c5f43',
    material: 'Cognac leather',
    description: 'Soft reading chair for relaxed work sessions.',
    locations: ['bali'],
  },
  {
    id: 'wide-monitor',
    name: '34-inch Ultrawide',
    category: 'monitor',
    pricePerDay: 14,
    accent: '#38bdf8',
    material: 'IPS display, USB-C dock',
    description: 'Wide display for design, trading, and code review.',
    locations: ['bali', 'chiang-mai'],
  },
  {
    id: 'studio-monitor',
    name: '27-inch Studio Display',
    category: 'monitor',
    pricePerDay: 11,
    accent: '#67e8f9',
    material: '4K panel',
    description: 'Sharp external display for clean workstation setups.',
    locations: ['chiang-mai'],
  },
  {
    id: 'halo-light',
    name: 'Halo Desk Light',
    category: 'lighting',
    pricePerDay: 5,
    accent: '#facc15',
    material: 'Warm dimmable LED',
    description: 'Soft lighting for evening calls and deep work.',
    locations: ['bali', 'chiang-mai'],
  },
  {
    id: 'sonic-bar',
    name: 'Sonic Call Bar',
    category: 'audio',
    pricePerDay: 9,
    accent: '#a78bfa',
    material: 'Mic array and speaker',
    description: 'Clean audio for remote meetings.',
    locations: ['bali', 'chiang-mai'],
  },
  {
    id: 'dock-tower',
    name: 'Dock Tower',
    category: 'storage',
    pricePerDay: 7,
    accent: '#34d399',
    material: 'Cable dock and storage',
    description: 'Keeps chargers, drives, and cables in one place.',
    locations: ['bali', 'chiang-mai'],
  },
  {
    id: 'living-plant',
    name: 'Living Desk Plant',
    category: 'plant',
    pricePerDay: 4,
    accent: '#22c55e',
    material: 'Low-maintenance greenery',
    description: 'Adds natural texture to the workspace.',
    locations: ['bali'],
  },
];

export const recentlySearched = [
  {
    location: 'Bali',
    date: '2026-06-12',
    items: 5,
  },
  {
    location: 'Chiang Mai',
    date: '2026-06-18',
    items: 7,
  },
  {
    location: 'Bali',
    date: '2026-06-21',
    items: 3,
  },
];
