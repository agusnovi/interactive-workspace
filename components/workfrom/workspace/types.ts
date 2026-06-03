import type { ComponentType } from 'react';
import { Product, ProductCategory } from '@/data/catalog';

export type PlacedItem = Product & {
  instanceId: string;
  x: number;
  y: number;
  scale: number;
};

export type RoomConfig = {
  width: number;
  height: number;
};

export type BlueprintAsset = {
  image: string;
  model: string;
  category: string;
  type: number;
};

export type EquipmentMode = {
  id: string;
  name: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  itemIds: string[];
};

export type CategoryOption = {
  id: ProductCategory | 'all';
  label: string;
};

export type GroupedCart = Record<string, { item: Product; quantity: number }>;
