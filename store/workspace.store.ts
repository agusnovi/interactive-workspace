'use client';

import { create } from 'zustand';
import { Product, WorkspaceItem } from '@/types/product';

interface WorkspaceStore {
  items: WorkspaceItem[];
  selectedId: string | null;

  addItem: (item: Product) => void;
  removeItem: (instanceId: string) => void;
  clearItems: () => void;

  setSelectedId: (id: string | null) => void;

  updateItemPosition: (
    instanceId: string,
    position: { x: number; y: number },
  ) => void;

  updateItemScale: (instanceId: string, scale: number) => void;

  totalPrice: () => number;
}

export const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  items: [],
  selectedId: null,

  addItem: (item) =>
    set((state) => ({
      items: [
        ...state.items,
        {
          ...item,
          instanceId: `${item.id}-${crypto.randomUUID()}`,
          x: null,
          y: null,
          scale: 1,
        },
      ],
    })),

  removeItem: (instanceId) =>
    set((state) => ({
      items: state.items.filter((item) => item.instanceId !== instanceId),
      selectedId: state.selectedId === instanceId ? null : state.selectedId,
    })),

  clearItems: () =>
    set({
      items: [],
      selectedId: null,
    }),

  setSelectedId: (id) =>
    set({
      selectedId: id,
    }),

  updateItemPosition: (instanceId, position) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.instanceId === instanceId
          ? {
              ...item,
              x: position.x,
              y: position.y,
            }
          : item,
      ),
    })),

  updateItemScale: (instanceId, scale) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.instanceId === instanceId
          ? {
              ...item,
              scale: Math.min(Math.max(scale, 0.45), 1.8),
            }
          : item,
      ),
    })),

  totalPrice: () => {
    const { items } = get();
    return items.reduce((total, item) => total + item.price, 0);
  },
}));
