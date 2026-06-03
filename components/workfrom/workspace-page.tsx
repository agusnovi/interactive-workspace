'use client';

import dynamic from 'next/dynamic';
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import {
  Grid2X2,
  Menu,
  PanelRightOpen,
  Ruler,
  Sparkles,
} from 'lucide-react';
import {
  LocationId,
  Product,
  ProductCategory,
  catalog,
} from '@/data/catalog';
import {
  CurrencyCode,
  getCatalogForLocation,
  getMinimumDeliveryDate,
  RentalDuration,
} from '@/lib/rental';
import { CalendarPicker } from './workspace/calendar';
import {
  buildCheckoutHref,
  buildWorkspaceHref,
  categoryLabels,
  equipmentModes,
  filterCatalog,
  getCalendarDays,
  groupPlacedItems,
  makePlacedItem,
  makePlacedItemsFromIds,
  workspaceSubtotal,
  toLocalDate,
} from './workspace/data';
import { WorkspaceHeader } from './workspace/header';
import {
  EquipmentCatalogPanel,
  EquipmentPresetsPanel,
  RentalSummaryPanel,
  RoomConfigurationPanel,
  SelectedItemToolbar,
} from './workspace/panels';
import { EquipmentMode, GroupedCart, PlacedItem, RoomConfig } from './workspace/types';

type WorkspacePageProps = {
  locationId: LocationId;
  deliveryDate: string;
  initialItemIds: string[];
  currency: CurrencyCode;
  duration: RentalDuration;
};

const WorkspaceBlueprintScene = dynamic(
  () =>
    import('./workspace/blueprint-scene').then(
      (module) => module.WorkspaceBlueprintScene,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 grid place-items-center bg-[#15120f] text-xs font-black uppercase tracking-[0.2em] text-[#fff6dc]/58">
        Loading canvas
      </div>
    ),
  },
);

const MobileWorkspaceSheet = dynamic(
  () =>
    import('./workspace/mobile-workspace-sheet').then(
      (module) => module.MobileWorkspaceSheet,
    ),
  { ssr: false },
);

const MobileDateSheet = dynamic(
  () =>
    import('./workspace/mobile-date-sheet').then(
      (module) => module.MobileDateSheet,
    ),
  { ssr: false },
);

export function WorkspacePage({
  locationId,
  deliveryDate,
  initialItemIds,
  currency,
  duration,
}: WorkspacePageProps) {
  const minimumDate = getMinimumDeliveryDate();
  const [room, setRoom] = useState<RoomConfig>({
    width: 6.8,
    height: 4.1,
  });
  const [activeDeliveryDate, setActiveDeliveryDate] = useState(deliveryDate);
  const [items, setItems] = useState<PlacedItem[]>(() =>
    makePlacedItemsFromIds(initialItemIds, catalog),
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    () => items[0]?.instanceId ?? null,
  );
  const [equipmentSearch, setEquipmentSearch] = useState('');
  const deferredEquipmentSearch = useDeferredValue(equipmentSearch);
  const [isCatalogPending, startCatalogTransition] = useTransition();
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>(
    'all',
  );
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [mobileWorkspaceMenuOpen, setMobileWorkspaceMenuOpen] = useState(false);
  const [roomPanelOpen, setRoomPanelOpen] = useState(false);
  const [equipmentModesOpen, setEquipmentModesOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() =>
    toLocalDate(deliveryDate),
  );
  const datePickerRef = useRef<HTMLDivElement | null>(null);
  const currencyPickerRef = useRef<HTMLDivElement | null>(null);

  const selectedItem = items.find((item) => item.instanceId === selectedId);
  const subtotal = useMemo(
    () => workspaceSubtotal(items, duration),
    [duration, items],
  );
  const availableCatalog = useMemo(
    () => getCatalogForLocation(locationId),
    [locationId],
  );
  const filteredCatalog = useMemo(
    () => filterCatalog(availableCatalog, activeCategory, deferredEquipmentSearch),
    [activeCategory, availableCatalog, deferredEquipmentSearch],
  );
  const calendarDays = getCalendarDays(calendarMonth);
  const grouped = useMemo<GroupedCart>(
    () => groupPlacedItems(items),
    [items],
  );

  const workspaceQuery = useMemo(
    () => ({
      locationId,
      deliveryDate: activeDeliveryDate,
      currency,
      duration,
    }),
    [activeDeliveryDate, currency, duration, locationId],
  );

  useEffect(() => {
    window.history.replaceState(null, '', buildWorkspaceHref(workspaceQuery));
  }, [workspaceQuery]);

  useEffect(() => {
    function closeHeaderPopups(event: PointerEvent) {
      const target = event.target as Node;
      const desktopDatePicker = window.matchMedia('(min-width: 768px)').matches;

      if (
        dateOpen &&
        desktopDatePicker &&
        datePickerRef.current &&
        !datePickerRef.current.contains(target)
      ) {
        setDateOpen(false);
      }

      if (
        currencyOpen &&
        currencyPickerRef.current &&
        !currencyPickerRef.current.contains(target)
      ) {
        setCurrencyOpen(false);
      }
    }

    document.addEventListener('pointerdown', closeHeaderPopups);

    return () => {
      document.removeEventListener('pointerdown', closeHeaderPopups);
    };
  }, [currencyOpen, dateOpen]);

  const checkoutHref = useMemo(() => {
    return buildCheckoutHref(workspaceQuery, items);
  }, [items, workspaceQuery]);

  const workspaceHref = useCallback(
    (next: {
      location?: LocationId;
      deliveryDate?: string;
      currency?: CurrencyCode;
      duration?: RentalDuration;
    }) => buildWorkspaceHref(workspaceQuery, next),
    [workspaceQuery],
  );

  function moveCalendarMonth(direction: -1 | 1) {
    setCalendarMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + direction, 1, 12),
    );
  }

  function addItem(product: Product) {
    const nextItem = makePlacedItem(product, items.length);
    startCatalogTransition(() => {
      setItems((current) => [...current, nextItem]);
      setSelectedId(nextItem.instanceId);
    });
  }

  function updateSelectedScale(delta: number) {
    if (!selectedId) return;
    setItems((current) =>
      current.map((item) =>
        item.instanceId === selectedId
          ? {
              ...item,
              scale: Math.min(Math.max(item.scale + delta, 0.65), 1.55),
            }
          : item,
      ),
    );
  }

  function moveSelected(dx: number, dy: number) {
    if (!selectedId) return;
    setItems((current) =>
      current.map((item) =>
        item.instanceId === selectedId
          ? {
              ...item,
              x: Math.min(Math.max(item.x + dx, 8), 92),
              y: Math.min(Math.max(item.y + dy, 20), 88),
            }
          : item,
      ),
    );
  }

  function removeSelected() {
    if (!selectedId) return;
    setItems((current) => current.filter((item) => item.instanceId !== selectedId));
    setSelectedId(null);
  }

  function applyEquipmentMode(mode: EquipmentMode) {
    const nextItems = makePlacedItemsFromIds(mode.itemIds, availableCatalog);

    startCatalogTransition(() => {
      setItems(nextItems);
      setSelectedId(nextItems[0]?.instanceId ?? null);
    });
  }

  const handleSceneSelect = useCallback((id: string | null) => {
    setSelectedId(id);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    startCatalogTransition(() => {
      setEquipmentSearch(value);
    });
  }, []);

  const handleCategoryChange = useCallback((category: ProductCategory | 'all') => {
    startCatalogTransition(() => {
      setActiveCategory(category);
    });
  }, []);

  return (
    <main className="min-h-screen bg-white p-5 text-[#201812]">
      <div className="pointer-events-none fixed inset-0 bg-[url('/noise.svg')] opacity-[0.035]" />

      <WorkspaceHeader
        activeDeliveryDate={activeDeliveryDate}
        currency={currency}
        duration={duration}
        currencyOpen={currencyOpen}
        currencyPickerRef={currencyPickerRef}
        dateOpen={dateOpen}
        datePickerRef={datePickerRef}
        locationId={locationId}
        workspaceHref={workspaceHref}
        onCurrencyToggle={() => {
          setCurrencyOpen((open) => !open);
          setDateOpen(false);
        }}
        onDateToggle={() => {
          setDateOpen((open) => !open);
          setCurrencyOpen(false);
        }}
        calendarPopover={
          <CalendarPicker
            activeDate={activeDeliveryDate}
            calendarDays={calendarDays}
            minimumDate={minimumDate}
            month={calendarMonth}
            onMonthMove={moveCalendarMonth}
            onSelectDate={(date) => {
              setActiveDeliveryDate(date);
              setDateOpen(false);
            }}
          />
        }
      />

      <section className="relative z-10 grid gap-4">
        <div className="rounded-sm bg-white p-0">
          <div className="relative min-h-[calc(100svh-190px)] overflow-hidden bg-black/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl md:min-h-[calc(100svh-175px)]">
            <WorkspaceBlueprintScene
              items={items}
              room={room}
              onSelect={handleSceneSelect}
            />
            <div className="pointer-events-none absolute bottom-4 left-4 z-30 hidden rounded-full border border-white/12 bg-black/52 px-4 py-2 text-xs font-bold text-[#fff6dc] shadow-[0_12px_34px_rgba(0,0,0,0.2)] backdrop-blur-xl md:block">
              Drag To Rotate · Scroll To Zoom · Right Drag To Pan
            </div>

            <button
              type="button"
              onClick={() => setMobileWorkspaceMenuOpen(true)}
              className="absolute left-3 top-3 z-50 flex h-11 items-center gap-2 rounded-full border border-white/16 bg-black/64 px-4 text-xs font-black text-[#fff6dc] shadow-[0_12px_34px_rgba(0,0,0,0.24)] backdrop-blur-xl md:hidden"
              aria-label="Open workspace menu"
            >
              <Menu className="size-4 text-[#f4c36f]" />
              Menu
            </button>

            <div className="absolute inset-x-3 top-3 z-50 hidden gap-3 md:left-1/2 md:right-auto md:grid md:w-[min(760px,calc(100%-2rem))] md:-translate-x-1/2">
              {roomPanelOpen ? (
                <RoomConfigurationPanel
                  room={room}
                  onMinimize={() => setRoomPanelOpen(false)}
                  onRoomChange={setRoom}
                />
              ) : (
                <FloatingOpenButton
                  icon={<Ruler className="size-4 text-[#f4c36f]" />}
                  label="Room Configuration"
                  onClick={() => setRoomPanelOpen(true)}
                />
              )}

              {equipmentModesOpen ? (
                <EquipmentPresetsPanel
                  modes={equipmentModes}
                  onApplyMode={applyEquipmentMode}
                  onMinimize={() => setEquipmentModesOpen(false)}
                />
              ) : (
                <FloatingOpenButton
                  icon={<Sparkles className="size-4 text-[#f4c36f]" />}
                  label="Default Layouts"
                  onClick={() => setEquipmentModesOpen(true)}
                />
              )}
            </div>

            {inventoryOpen ? (
              <aside className="absolute left-4 top-4 z-40 hidden max-h-[calc(100%-2rem)] w-80 overflow-hidden rounded-sm border border-white/16 bg-white/82 text-[#24170c] shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl md:block">
                <EquipmentCatalogPanel
                  activeCategory={activeCategory}
                  categories={categoryLabels}
                  currency={currency}
                  duration={duration}
                  products={filteredCatalog}
                  search={equipmentSearch}
                  onAddItem={addItem}
                  onCategoryChange={handleCategoryChange}
                  onMinimize={() => setInventoryOpen(false)}
                  onSearchChange={handleSearchChange}
                />
              </aside>
            ) : (
              <button
                type="button"
                onClick={() => setInventoryOpen(true)}
                className="absolute left-4 top-4 z-40 hidden h-11 items-center gap-2 rounded-full border border-white/16 bg-black/58 px-4 text-xs font-black text-[#fff6dc] shadow-[0_12px_34px_rgba(0,0,0,0.2)] backdrop-blur-xl md:flex"
              >
                <Grid2X2 className="size-4 text-[#f4c36f]" />
                Browse Categories
              </button>
            )}

            {detailsOpen ? (
              <aside className="absolute right-4 top-4 z-40 hidden max-h-[calc(100%-2rem)] w-[340px] overflow-y-auto rounded-sm border border-white/16 bg-white/84 p-4 text-[#24170c] shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl md:block">
                <RentalSummaryPanel
                  checkoutHref={checkoutHref}
                  currency={currency}
                  duration={duration}
                  grouped={grouped}
                  itemCount={items.length}
                  subtotal={subtotal}
                  onMinimize={() => setDetailsOpen(false)}
                />
              </aside>
            ) : (
              <button
                type="button"
                onClick={() => setDetailsOpen(true)}
                className="absolute right-4 top-4 z-40 hidden h-11 items-center gap-2 rounded-full border border-white/16 bg-black/58 px-4 text-xs font-black text-[#fff6dc] shadow-[0_12px_34px_rgba(0,0,0,0.2)] backdrop-blur-xl md:flex"
              >
                <PanelRightOpen className="size-4 text-[#f4c36f]" />
                View Rental Summary
              </button>
            )}

            {isCatalogPending && (
              <div className="pointer-events-none absolute right-4 bottom-4 z-30 hidden rounded-full border border-white/12 bg-black/52 px-3 py-2 text-[0.65rem] font-black uppercase tracking-[0.18em] text-[#fff6dc]/72 md:block">
                Updating
              </div>
            )}

            <SelectedItemToolbar
              selectedItem={selectedItem}
              detailsOpen={detailsOpen}
              onMove={moveSelected}
              onRemove={removeSelected}
              onScale={updateSelectedScale}
            />
          </div>
        </div>
      </section>

      <MobileWorkspaceSheet
        activeCategory={activeCategory}
        categories={categoryLabels}
        checkoutHref={checkoutHref}
        currency={currency}
        duration={duration}
        equipmentSearch={equipmentSearch}
        filteredCatalog={filteredCatalog}
        grouped={grouped}
        itemCount={items.length}
        modes={equipmentModes}
        open={mobileWorkspaceMenuOpen}
        room={room}
        subtotal={subtotal}
        onAddItem={addItem}
        onApplyMode={applyEquipmentMode}
        onCategoryChange={handleCategoryChange}
        onClose={() => setMobileWorkspaceMenuOpen(false)}
        onRoomChange={setRoom}
        onSearchChange={handleSearchChange}
      />

      <MobileDateSheet
        activeDate={activeDeliveryDate}
        calendarDays={calendarDays}
        minimumDate={minimumDate}
        month={calendarMonth}
        open={dateOpen}
        onClose={() => setDateOpen(false)}
        onMonthMove={moveCalendarMonth}
        onSelectDate={setActiveDeliveryDate}
      />
    </main>
  );
}

function FloatingOpenButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="justify-self-start rounded-full border border-white/16 bg-black/58 px-4 py-3 text-xs font-black text-[#fff6dc] shadow-[0_12px_34px_rgba(0,0,0,0.2)] backdrop-blur-xl"
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
    </button>
  );
}
