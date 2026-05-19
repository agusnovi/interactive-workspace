'use client';

import { create } from 'zustand';
import { Product, WorkspaceItem } from '@/types/product';

interface WorkspaceStore {
  items: WorkspaceItem[];

  addItem: (item: Product) => void;
  removeItem: (instanceId: string) => void;
  clearItems: () => void;

  totalPrice: () => number;
}

export const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  items: [],

  addItem: (item) =>
    set((state) => ({
      items: [
        ...state.items,
        {
          ...item,
          instanceId: `${item.id}-${crypto.randomUUID()}`,
        },
      ],
    })),

  removeItem: (instanceId) =>
    set((state) => ({
      items: state.items.filter((item) => item.instanceId !== instanceId),
    })),

  clearItems: () => set({ items: [] }),

  totalPrice: () => {
    const { items } = get();

    return items.reduce((total, item) => total + item.price, 0);
  },
}));
