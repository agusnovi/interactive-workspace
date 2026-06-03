import {
  BriefcaseBusiness,
  MonitorCog,
  Video,
} from 'lucide-react';
import {
  LocationId,
  Product,
  ProductCategory,
} from '@/data/catalog';
import { ITEMS } from '@/lib/blueprint3d/constants';
import {
  CurrencyCode,
  encodeCart,
  RentalDuration,
  rentalUnitPrice,
} from '@/lib/rental';
import {
  BlueprintAsset,
  CategoryOption,
  EquipmentMode,
  GroupedCart,
  PlacedItem,
  RoomConfig,
} from './types';

type WorkspaceQuery = {
  locationId: LocationId;
  deliveryDate: string;
  currency: CurrencyCode;
  duration: RentalDuration;
};

type WorkspaceHrefOverrides = Partial<{
  location: LocationId;
  deliveryDate: string;
  currency: CurrencyCode;
  duration: RentalDuration;
}>;

export const blueprintAssetsByKey = ITEMS.reduce<Record<string, BlueprintAsset>>(
  (acc, item) => {
    acc[item.key] = {
      category: item.category,
      image: item.image,
      model: item.model,
      type: Number(item.type) || 1,
    };
    return acc;
  },
  {},
);

export const blueprintAssetKeys: Record<ProductCategory, string> = {
  desk: 'tableTen',
  chair: 'chairThree',
  monitor: 'storageSixteen',
  lighting: 'lightTwo',
  audio: 'storageSix',
  storage: 'storageThree',
  plant: 'tableEleven',
};

export const blueprintAssets: Partial<Record<ProductCategory, BlueprintAsset>> = {
  desk: blueprintAssetsByKey[blueprintAssetKeys.desk],
  chair: blueprintAssetsByKey[blueprintAssetKeys.chair],
  monitor: blueprintAssetsByKey[blueprintAssetKeys.monitor],
  lighting: blueprintAssetsByKey[blueprintAssetKeys.lighting],
  audio: blueprintAssetsByKey[blueprintAssetKeys.audio],
  storage: blueprintAssetsByKey[blueprintAssetKeys.storage],
  plant: blueprintAssetsByKey[blueprintAssetKeys.plant],
};

export const locationOptions: Array<{
  id: LocationId;
  label: string;
  country: string;
  flag: string;
}> = [
  {
    id: 'bali',
    label: 'Bali',
    country: 'Indonesia',
    flag: '🇮🇩',
  },
  {
    id: 'chiang-mai',
    label: 'Chiang Mai',
    country: 'Thailand',
    flag: '🇹🇭',
  },
];

export const currencyOptions: Array<{
  code: CurrencyCode;
  label: string;
  flag: string;
}> = [
  { code: 'usd', label: 'USD', flag: '🇺🇸' },
  { code: 'idr', label: 'IDR', flag: '🇮🇩' },
  { code: 'thb', label: 'THB', flag: '🇹🇭' },
];

export const categoryLabels: CategoryOption[] = [
  { id: 'all', label: 'All' },
  { id: 'desk', label: 'Desks' },
  { id: 'chair', label: 'Chairs' },
  { id: 'monitor', label: 'Monitors' },
  { id: 'lighting', label: 'Lighting' },
  { id: 'audio', label: 'Audio' },
  { id: 'storage', label: 'Storage' },
  { id: 'plant', label: 'Plants' },
];

export const equipmentModes: EquipmentMode[] = [
  {
    id: 'focus',
    name: 'Focus Desk',
    description: 'Desk, ergonomic chair, monitor, and warm task light.',
    icon: BriefcaseBusiness,
    itemIds: ['atlas-desk', 'aeron-chair', 'wide-monitor', 'halo-light'],
  },
  {
    id: 'creator',
    name: 'Creator Studio',
    description: 'Wide screen, audio bar, storage dock, and better lighting.',
    icon: MonitorCog,
    itemIds: [
      'atlas-desk',
      'aeron-chair',
      'wide-monitor',
      'sonic-bar',
      'dock-tower',
      'halo-light',
    ],
  },
  {
    id: 'calls',
    name: 'Video Calls',
    description: 'Clean daily setup for remote meetings and calls.',
    icon: Video,
    itemIds: ['terra-desk', 'aeron-chair', 'studio-monitor', 'sonic-bar'],
  },
];

export const weekdayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
export const mobileWeekdayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function defaultPosition(index: number) {
  const positions = [
    { x: 50, y: 56 },
    { x: 44, y: 64 },
    { x: 56, y: 45 },
    { x: 64, y: 64 },
    { x: 36, y: 48 },
    { x: 70, y: 49 },
  ];

  return positions[index % positions.length];
}

export function makePlacedItem(product: Product, index: number): PlacedItem {
  return {
    ...product,
    instanceId: `${product.id}-${crypto.randomUUID()}`,
    ...defaultPosition(index),
    scale: 1,
  };
}

export function makePlacedItemsFromIds(
  itemIds: string[],
  products: Product[],
): PlacedItem[] {
  return itemIds
    .map((id, index) => {
      const product = products.find((item) => item.id === id);
      return product ? makePlacedItem(product, index) : null;
    })
    .filter((item): item is PlacedItem => Boolean(item));
}

export function groupPlacedItems(items: PlacedItem[]): GroupedCart {
  return items.reduce<GroupedCart>((acc, item) => {
    acc[item.id] = acc[item.id] ?? { item, quantity: 0 };
    acc[item.id].quantity += 1;
    return acc;
  }, {});
}

export function workspaceSubtotal(
  items: PlacedItem[],
  duration: RentalDuration,
) {
  return items.reduce(
    (sum, item) => sum + rentalUnitPrice(item.pricePerDay, duration),
    0,
  );
}

function workspaceParams(query: WorkspaceQuery) {
  return new URLSearchParams({
    location: query.locationId,
    deliveryDate: query.deliveryDate,
    currency: query.currency,
    duration: query.duration,
  });
}

export function buildWorkspaceHref(
  query: WorkspaceQuery,
  overrides: WorkspaceHrefOverrides = {},
) {
  const params = workspaceParams({
    locationId: overrides.location ?? query.locationId,
    deliveryDate: overrides.deliveryDate ?? query.deliveryDate,
    currency: overrides.currency ?? query.currency,
    duration: overrides.duration ?? query.duration,
  });

  return `/workspace?${params.toString()}`;
}

export function buildCheckoutHref(query: WorkspaceQuery, items: PlacedItem[]) {
  const params = workspaceParams(query);
  const encodedItems = encodeCart(items);

  if (encodedItems) {
    params.set('items', encodedItems);
  }

  return `/checkout?${params.toString()}`;
}

export function toLocalDate(date: string) {
  return new Date(`${date}T12:00:00`);
}

export function toDateInputValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function formatMonth(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function getCalendarDays(month: Date) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const offset = firstDay.getDay();
  const days: Array<string | null> = Array.from({ length: offset }, () => null);

  for (let day = 1; day <= daysInMonth; day += 1) {
    days.push(toDateInputValue(new Date(year, monthIndex, day, 12)));
  }

  return days;
}

function blueprintCorners(room: RoomConfig): Record<string, { x: number; y: number }> {
  const width = room.width * 100;
  const height = room.height * 100;

  return {
    c1: { x: 0, y: 0 },
    c2: { x: width, y: 0 },
    c3: { x: width, y: -height },
    c4: { x: 0, y: -height },
  };
}

function blueprintWalls(corners: Record<string, { x: number; y: number }>) {
  const keys = Object.keys(corners);
  const texture = {
    url: 'https://cdn-images.lumenfeng.com/models-cover/wallmap.png',
    stretch: true,
    scale: 0,
  };

  return keys.map((corner, index) => ({
    corner1: corner,
    corner2: keys[(index + 1) % keys.length],
    frontTexture: texture,
    backTexture: texture,
  }));
}

export function buildBlueprintRoom(room: RoomConfig, items: PlacedItem[]) {
  const corners = blueprintCorners(room);
  const xValues = Object.values(corners).map((corner) => corner.x);
  const yValues = Object.values(corners).map((corner) => corner.y);
  const minX = Math.min(...xValues) + 70;
  const maxX = Math.max(...xValues) - 70;
  const minY = Math.min(...yValues) + 70;
  const maxY = Math.max(...yValues) - 70;

  return {
    floorplan: {
      corners,
      walls: blueprintWalls(corners),
      wallTextures: [],
      floorTextures: {},
      newFloorTextures: {},
    },
    items: items.map((item) => {
      const asset = blueprintAssets[item.category];

      return {
        item_name: item.instanceId,
        item_type: asset?.type ?? 1,
        model_url: asset?.model ?? '',
        xpos: minX + ((maxX - minX) * item.x) / 100,
        ypos: 0,
        zpos: minY + ((maxY - minY) * item.y) / 100,
        rotation: ((item.x - 50) / 100) * Math.PI * 0.24,
        scale_x: item.scale,
        scale_y: item.scale,
        scale_z: item.scale,
        fixed: false,
        resizable: true,
        description: item.name,
      };
    }),
  };
}

export function filterCatalog(
  products: Product[],
  category: ProductCategory | 'all',
  search: string,
) {
  const normalizedSearch = search.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category;
    const matchesSearch = normalizedSearch
      ? [
          product.name,
          product.material,
          product.category,
          product.description,
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedSearch)
      : true;

    return matchesCategory && matchesSearch;
  });
}
