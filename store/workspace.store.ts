'use client';

import { create } from 'zustand';
import { Product } from '@/types/product';

interface WorkspaceStore {
  desk: Product | null;
  chair: Product | null;
  accessories: Product[];

  setDesk: (desk: Product) => void;
  setChair: (chair: Product) => void;
  toggleAccessory: (item: Product) => void;

  totalPrice: () => number;
}

export const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  desk: null,
  chair: null,
  accessories: [],

  setDesk: (desk) => set({ desk }),

  setChair: (chair) => set({ chair }),

  toggleAccessory: (item) =>
    set((state) => {
      const exists = state.accessories.find((x) => x.id === item.id);

      if (exists) {
        return {
          accessories: state.accessories.filter((x) => x.id !== item.id),
        };
      }

      return {
        accessories: [...state.accessories, item],
      };
    }),

  totalPrice: () => {
    const { desk, chair, accessories } = get();

    return (
      (desk?.price || 0) +
      (chair?.price || 0) +
      accessories.reduce((acc, item) => acc + item.price, 0)
    );
  },
}));
