'use client';

import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { Product, ProductCategory } from '@/data/catalog';
import { CurrencyCode, RentalDuration } from '@/lib/rental';
import {
  EquipmentCatalogPanel,
  EquipmentPresetsPanel,
  RentalSummaryPanel,
  RoomConfigurationPanel,
} from './panels';
import {
  CategoryOption,
  EquipmentMode,
  GroupedCart,
  RoomConfig,
} from './types';

type MobileWorkspaceSheetProps = {
  activeCategory: ProductCategory | 'all';
  categories: CategoryOption[];
  checkoutHref: string;
  currency: CurrencyCode;
  duration: RentalDuration;
  equipmentSearch: string;
  filteredCatalog: Product[];
  grouped: GroupedCart;
  itemCount: number;
  modes: EquipmentMode[];
  open: boolean;
  room: RoomConfig;
  subtotal: number;
  onAddItem: (product: Product) => void;
  onApplyMode: (mode: EquipmentMode) => void;
  onCategoryChange: (category: ProductCategory | 'all') => void;
  onClose: () => void;
  onRoomChange: (room: RoomConfig) => void;
  onSearchChange: (value: string) => void;
};

export function MobileWorkspaceSheet({
  activeCategory,
  categories,
  checkoutHref,
  currency,
  duration,
  equipmentSearch,
  filteredCatalog,
  grouped,
  itemCount,
  modes,
  open,
  room,
  subtotal,
  onAddItem,
  onApplyMode,
  onCategoryChange,
  onClose,
  onRoomChange,
  onSearchChange,
}: MobileWorkspaceSheetProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[210] bg-black/48 md:hidden"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="absolute inset-x-0 bottom-0 flex max-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-t-[28px] border border-[#f4c36f]/35 bg-[#120e08]/96 text-[#fff6dc] shadow-[0_-24px_70px_rgba(0,0,0,0.46)] backdrop-blur-xl">
        <div className="mx-auto mt-2 h-1.5 w-20 rounded-full bg-[#fff0c8]/38" />

        <div className="flex items-center justify-between px-5 pb-4 pt-5">
          <div>
            <p className="text-xs font-black text-[#f4c36f]">
              Workspace Tools
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#fff6dc]">
              Configure Rental
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full bg-white/10 text-[#fff6dc]/82"
            aria-label="Close workspace menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
          <RoomConfigurationPanel
            room={room}
            tone="dark"
            onRoomChange={onRoomChange}
          />
          <EquipmentPresetsPanel
            modes={modes}
            tone="dark"
            onApplyMode={onApplyMode}
          />
          <EquipmentCatalogPanel
            activeCategory={activeCategory}
            categories={categories}
            currency={currency}
            duration={duration}
            products={filteredCatalog}
            search={equipmentSearch}
            tone="dark"
            onAddItem={onAddItem}
            onCategoryChange={onCategoryChange}
            onSearchChange={onSearchChange}
          />
          <RentalSummaryPanel
            checkoutHref={checkoutHref}
            currency={currency}
            duration={duration}
            grouped={grouped}
            itemCount={itemCount}
            subtotal={subtotal}
            tone="dark"
          />
        </div>

        <div className="border-t border-[#fff0c8]/12 bg-[#120e08]/96 px-5 py-5 shadow-[0_-12px_24px_rgba(0,0,0,0.26)]">
          <Link
            href={checkoutHref}
            className={`premium-button flex h-14 w-full items-center justify-center gap-3 rounded-sm text-base font-black ${
              itemCount === 0 ? 'pointer-events-none opacity-45' : ''
            }`}
          >
            Continue Checkout
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
