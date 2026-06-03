'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Minus,
  PanelLeftClose,
  PanelRightClose,
  Plus,
  Ruler,
  Search,
  Sparkles,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Product, ProductCategory } from '@/data/catalog';
import {
  CurrencyCode,
  formatMoney,
  RentalDuration,
  rentalPeriodLabel,
  rentalPeriodSuffix,
  rentalUnitPrice,
} from '@/lib/rental';
import { ProductVisual } from '../product-visual';
import { blueprintAssets } from './data';
import {
  CategoryOption,
  EquipmentMode,
  GroupedCart,
  PlacedItem,
  RoomConfig,
} from './types';

type Tone = 'light' | 'dark';

function sectionText(tone: Tone) {
  return tone === 'dark'
    ? {
        accent: 'text-[#f4c36f]',
        body: 'text-[#fff6dc]',
        muted: 'text-[#fff0c8]/68',
        input:
          'border-white/12 bg-white/10 text-[#fff6dc] placeholder:text-[#fff0c8]/48 focus:border-[#f4c36f]',
      }
    : {
        accent: 'text-[#9a6f32]',
        body: 'text-[#24170c]',
        muted: 'text-[#6f5a42]',
        input:
          'border-[#7b5a2e]/14 bg-white/62 text-[#24170c] placeholder:text-[#6f5a42]/54 focus:border-[#b99155]',
      };
}

export function RoomConfigurationPanel({
  room,
  tone = 'light',
  onRoomChange,
  onMinimize,
}: {
  room: RoomConfig;
  tone?: Tone;
  onRoomChange: (room: RoomConfig) => void;
  onMinimize?: () => void;
}) {
  const colors = sectionText(tone);

  return (
    <section
      className={
        tone === 'dark'
          ? 'border-t border-white/10 py-5'
          : 'rounded-sm border border-white/16 bg-white/86 p-3 text-[#24170c] shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl'
      }
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className={`grid size-9 place-items-center rounded-full ${
            tone === 'dark' ? 'bg-[#f4c36f] text-[#100b05]' : 'bg-[#24170c] text-[#f4c36f]'
          }`}>
            <Ruler className="size-4" />
          </span>
          <div>
            <p className={`text-xs font-black ${colors.accent}`}>
              Room Configuration
            </p>
            <p className={`text-sm font-black ${colors.body}`}>
              {room.width.toFixed(1)}m x {room.height.toFixed(1)}m
            </p>
          </div>
        </div>
        {onMinimize && (
          <button
            type="button"
            onClick={onMinimize}
            className="grid size-9 place-items-center rounded-full bg-[#f1e3c9] text-[#4b3926]"
            aria-label="Minimize room configuration"
          >
            <Minus className="size-4" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className={`grid gap-1 text-xs font-black ${colors.muted}`}>
          Width
          <input
            type="number"
            min="3"
            max="10"
            step="0.1"
            value={room.width}
            onChange={(event) =>
              onRoomChange({
                ...room,
                width: Math.min(Math.max(Number(event.target.value) || 3, 3), 10),
              })
            }
            className={`h-11 rounded-sm border px-3 text-sm font-black outline-none ${colors.input}`}
          />
        </label>
        <label className={`grid gap-1 text-xs font-black ${colors.muted}`}>
          Height
          <input
            type="number"
            min="2.5"
            max="8"
            step="0.1"
            value={room.height}
            onChange={(event) =>
              onRoomChange({
                ...room,
                height: Math.min(
                  Math.max(Number(event.target.value) || 2.5, 2.5),
                  8,
                ),
              })
            }
            className={`h-11 rounded-sm border px-3 text-sm font-black outline-none ${colors.input}`}
          />
        </label>
      </div>
    </section>
  );
}

export function EquipmentPresetsPanel({
  modes,
  tone = 'light',
  onApplyMode,
  onMinimize,
}: {
  modes: EquipmentMode[];
  tone?: Tone;
  onApplyMode: (mode: EquipmentMode) => void;
  onMinimize?: () => void;
}) {
  return (
    <section
      className={
        tone === 'dark'
          ? 'border-t border-white/10 py-5'
          : 'overflow-hidden rounded-sm border border-white/16 bg-[#120e08]/88 text-[#fff6dc] shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl'
      }
    >
      <div className={tone === 'dark' ? 'mb-3' : 'flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2'}>
        <div>
          <p className="text-xs font-black text-[#f4c36f]">Default Layouts</p>
          <p className="text-sm font-black text-[#fff6dc]">Equipment Presets</p>
        </div>
        {onMinimize && (
          <button
            type="button"
            onClick={onMinimize}
            className="grid size-9 place-items-center rounded-full bg-white/12 text-[#fff6dc]"
            aria-label="Minimize equipment layouts"
          >
            <Minus className="size-4" />
          </button>
        )}
      </div>
      <div className={`hide-scrollbar flex gap-2 overflow-x-auto ${tone === 'dark' ? '' : 'p-3'}`}>
        {modes.map((mode) => {
          const Icon = mode.icon;

          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onApplyMode(mode)}
              className="group grid min-w-[220px] grid-cols-[40px_minmax(0,1fr)] items-center gap-3 rounded-sm border border-white/12 bg-white/8 p-3 text-left transition hover:border-[#f4c36f]/60 hover:bg-white/12 md:grid-cols-[44px_minmax(0,1fr)]"
            >
              <span className="grid size-10 place-items-center rounded-full bg-[#f4c36f] text-[#100b05] md:size-11">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-sm font-black text-[#fff6dc]">
                  {mode.name}
                  <Sparkles className="hidden size-3.5 text-[#f4c36f] opacity-0 transition group-hover:opacity-100 md:block" />
                </span>
                <span className="mt-1 block text-xs font-medium leading-4 text-[#fff0c8]/68">
                  {mode.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function EquipmentCatalogPanel({
  activeCategory,
  categories,
  currency,
  duration,
  products,
  search,
  tone = 'light',
  onAddItem,
  onCategoryChange,
  onMinimize,
  onSearchChange,
}: {
  activeCategory: ProductCategory | 'all';
  categories: CategoryOption[];
  currency: CurrencyCode;
  duration: RentalDuration;
  products: Product[];
  search: string;
  tone?: Tone;
  onAddItem: (product: Product) => void;
  onCategoryChange: (category: ProductCategory | 'all') => void;
  onMinimize?: () => void;
  onSearchChange: (value: string) => void;
}) {
  const dark = tone === 'dark';

  return (
    <section className={dark ? 'border-t border-white/10 py-5' : ''}>
      <div className={dark ? 'mb-3' : 'flex items-center justify-between border-b border-[#7b5a2e]/10 p-4'}>
        <div>
          <p className={`text-xs font-black ${dark ? 'text-[#f4c36f]' : 'text-[#9a6f32]'}`}>
            Categories
          </p>
          <h2 className={`mt-1 text-2xl font-black ${dark ? 'text-[#fff6dc]' : 'text-[#24170c]'}`}>
            Equipment Catalog
          </h2>
        </div>
        {onMinimize && (
          <button
            type="button"
            onClick={onMinimize}
            className="grid size-9 place-items-center rounded-full bg-[#f1e3c9] text-[#4b3926]"
            aria-label="Hide equipment categories"
          >
            <PanelLeftClose className="size-4" />
          </button>
        )}
      </div>
      <div className={dark ? '' : 'border-b border-[#7b5a2e]/10 p-3'}>
        <label className={`relative block ${dark ? 'mb-3' : ''}`}>
          <Search className={`pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 ${dark ? 'text-[#f4c36f]' : 'text-[#9a6f32]'}`} />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search equipment"
            className={`w-full rounded-full border pl-9 pr-3 text-sm font-bold outline-none ${
              dark
                ? 'h-11 border-white/12 bg-white/10 text-[#fff6dc] placeholder:text-[#fff0c8]/48 focus:border-[#f4c36f]'
                : 'h-10 border-[#7b5a2e]/14 bg-white/62 text-[#24170c] placeholder:text-[#6f5a42]/54 focus:border-[#b99155]'
            }`}
          />
        </label>
      </div>
      <div className={`hide-scrollbar flex gap-2 overflow-x-auto ${dark ? 'mb-3' : 'border-b border-[#7b5a2e]/10 p-3'}`}>
        {categories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => onCategoryChange(id)}
            className={`shrink-0 rounded-full px-3 py-2 text-xs font-black transition ${
              activeCategory === id
                ? dark
                  ? 'bg-[#f4c36f] text-[#100b05]'
                  : 'bg-[#b99155] text-white'
                : dark
                  ? 'border border-white/12 bg-white/8 text-[#fff0c8]/74'
                  : 'border border-[#7b5a2e]/14 bg-white/52 text-[#6f5a42] hover:border-[#b99155]/50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={`grid gap-3 overflow-y-auto ${dark ? '' : 'max-h-[calc(37svh-178px)] p-3 sm:grid-cols-2 md:max-h-[calc(100svh-450px)] md:grid-cols-1'}`}>
        {products.length === 0 ? (
          <p className={`rounded-sm border p-4 text-sm font-bold ${
            dark
              ? 'border-white/12 bg-white/8 text-[#fff0c8]/68'
              : 'border-[#7b5a2e]/10 bg-white/50 text-[#6f5a42]'
          }`}>
            No equipment found.
          </p>
        ) : (
          products.map((product) => (
            <button
              key={product.id}
              onClick={() => onAddItem(product)}
              className={`grid items-center gap-3 rounded-sm border p-2 text-left ${
                dark
                  ? 'grid-cols-[76px_minmax(0,1fr)] border-white/12 bg-white/8'
                  : 'group grid-cols-[84px_minmax(0,1fr)] border-[#7b5a2e]/12 bg-white/58 transition hover:border-[#b99155]/60 hover:bg-[#fff7e7]'
              }`}
            >
              <span className={`relative grid place-items-center overflow-hidden rounded-sm ${dark ? 'h-20 w-[76px]' : 'h-20 w-24'}`}>
                {blueprintAssets[product.category]?.image ? (
                  <span
                    className="h-full w-full bg-contain bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url(${blueprintAssets[product.category]?.image})`,
                    }}
                  />
                ) : (
                  <ProductVisual
                    category={product.category}
                    accent={product.accent}
                    compact
                  />
                )}
              </span>
              <span className="min-w-0">
                <span className={`block truncate text-sm font-black ${dark ? 'text-[#fff6dc]' : 'text-[#24170c]'}`}>
                  {product.name}
                </span>
                <span className={`mt-1 block truncate text-xs ${dark ? 'text-[#fff0c8]/62' : 'text-[#6f5a42]'}`}>
                  {product.material}
                </span>
                <span className="mt-2 flex items-center justify-between gap-2">
                  <span className={`text-sm font-black ${dark ? 'text-[#f4c36f]' : 'text-[#9a6f32]'}`}>
                    {formatMoney(rentalUnitPrice(product.pricePerDay, duration), currency)}
                    {rentalPeriodSuffix(duration)}
                  </span>
                  <span className={`grid size-7 place-items-center rounded-full ${
                    dark
                      ? 'bg-[#f4c36f] text-[#100b05]'
                      : 'bg-[#b99155] text-white transition group-hover:scale-105'
                  }`}>
                    <Plus className="size-4" />
                  </span>
                </span>
              </span>
            </button>
          ))
        )}
      </div>
    </section>
  );
}

export function RentalSummaryPanel({
  checkoutHref,
  currency,
  duration,
  grouped,
  itemCount,
  subtotal,
  tone = 'light',
  onMinimize,
}: {
  checkoutHref: string;
  currency: CurrencyCode;
  duration: RentalDuration;
  grouped: GroupedCart;
  itemCount: number;
  subtotal: number;
  tone?: Tone;
  onMinimize?: () => void;
}) {
  const dark = tone === 'dark';

  return (
    <section className={dark ? 'border-t border-white/10 py-5' : ''}>
      <div className={dark ? 'mb-4' : 'mb-4 flex items-start justify-between gap-3'}>
        <div>
          <p className={`text-xs font-black ${dark ? 'text-[#f4c36f]' : 'text-[#9a6f32]'}`}>
            Rental Summary
          </p>
          <h2 className={`mt-1 font-black ${dark ? 'text-2xl text-[#fff6dc]' : 'text-3xl text-[#24170c]'}`}>
            {rentalPeriodLabel(duration)}
          </h2>
        </div>
        {onMinimize && (
          <button
            type="button"
            onClick={onMinimize}
            className="grid size-9 place-items-center rounded-full bg-[#f1e3c9] text-[#4b3926]"
            aria-label="Hide rental summary"
          >
            <PanelRightClose className="size-4" />
          </button>
        )}
      </div>

      <div className="grid gap-3">
        {Object.values(grouped).length === 0 ? (
          <p className={`rounded-sm border p-4 text-sm ${dark ? 'border-white/12 bg-white/8 text-[#fff0c8]/68' : 'border-[#7b5a2e]/10 bg-white/50 text-[#6f5a42]'}`}>
            No Equipment Selected Yet.
          </p>
        ) : (
          Object.values(grouped).map(({ item, quantity }) => (
            <div
              key={`${dark ? 'mobile-' : ''}summary-${item.id}`}
              className={`flex items-start justify-between gap-4 border-b pb-3 ${dark ? 'border-white/10' : 'border-[#7b5a2e]/10'}`}
            >
              <div>
                <p className={`text-sm font-bold ${dark ? 'text-[#fff6dc]' : 'text-[#24170c]'}`}>
                  {item.name}
                </p>
                <p className={`mt-1 text-xs ${dark ? 'text-[#fff0c8]/62' : 'text-[#6f5a42]'}`}>
                  {quantity} x {formatMoney(rentalUnitPrice(item.pricePerDay, duration), currency)}
                  {rentalPeriodSuffix(duration)}
                </p>
              </div>
              <p className={`text-sm font-black ${dark ? 'text-[#f4c36f]' : 'text-[#9a6f32]'}`}>
                {formatMoney(rentalUnitPrice(item.pricePerDay, duration) * quantity, currency)}
              </p>
            </div>
          ))
        )}
      </div>

      <div className={`${dark ? 'mt-5' : 'mb-5 mt-5'} flex items-end justify-between`}>
        <p className={`text-sm ${dark ? 'text-[#fff0c8]/62' : 'text-[#6f5a42]'}`}>Subtotal</p>
        <p className={`font-black ${dark ? 'text-3xl text-[#fff6dc]' : 'text-4xl text-[#24170c]'}`}>
          {formatMoney(subtotal, currency)}
        </p>
      </div>

      {!dark && (
        <Link
          href={checkoutHref}
          className={`rental-quote-button group relative z-10 flex w-full items-center justify-center gap-3 rounded-sm px-5 py-4 text-sm font-black md:py-5 md:text-base ${
            itemCount === 0 ? 'pointer-events-none opacity-45' : ''
          }`}
        >
          Continue Checkout
          <ArrowRight className="size-4" />
        </Link>
      )}
    </section>
  );
}

export function SelectedItemToolbar({
  selectedItem,
  detailsOpen,
  onMove,
  onRemove,
  onScale,
}: {
  selectedItem?: PlacedItem;
  detailsOpen: boolean;
  onMove: (dx: number, dy: number) => void;
  onRemove: () => void;
  onScale: (delta: number) => void;
}) {
  if (!selectedItem) return null;

  return (
    <div
      className={`absolute left-1/2 z-50 flex max-w-[calc(100%-1rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-white/16 bg-black/76 p-1 text-[#fff6dc] shadow-[0_14px_38px_rgba(0,0,0,0.24)] backdrop-blur-xl ${
        detailsOpen ? 'bottom-3 md:bottom-4' : 'bottom-4'
      }`}
    >
      {([
        {
          label: 'Zoom selected item out',
          icon: <ZoomOut className="size-3.5" />,
          action: () => onScale(-0.08),
        },
        {
          label: 'Move selected item left',
          icon: <ArrowLeft className="size-3.5" />,
          action: () => onMove(-3, 0),
        },
        {
          label: 'Move selected item up',
          icon: <ArrowUp className="size-3.5" />,
          action: () => onMove(0, -3),
        },
        {
          label: 'Move selected item down',
          icon: <ArrowDown className="size-3.5" />,
          action: () => onMove(0, 3),
        },
        {
          label: 'Move selected item right',
          icon: <ArrowRight className="size-3.5" />,
          action: () => onMove(3, 0),
        },
        {
          label: 'Zoom selected item in',
          icon: <ZoomIn className="size-3.5" />,
          action: () => onScale(0.08),
        },
      ] satisfies Array<{ label: string; icon: ReactNode; action: () => void }>).map(({ label, icon, action }) => (
        <button
          key={label}
          type="button"
          onClick={action}
          className="grid size-7 place-items-center rounded-full bg-white/12 text-[#fff6dc] md:size-8"
          aria-label={label}
        >
          {icon}
        </button>
      ))}
      <button
        type="button"
        onClick={onRemove}
        className="grid size-7 place-items-center rounded-full bg-red-100 text-red-700 md:size-8"
        aria-label="Delete selected item"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}
