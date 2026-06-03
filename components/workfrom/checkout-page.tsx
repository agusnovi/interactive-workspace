'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CreditCard,
  Home,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import { CartLine, LocationId, locations } from '@/data/catalog';
import {
  cartItemCount,
  cartSubtotal,
  CurrencyCode,
  formatDateLabel,
  formatMoney,
  getMinimumDeliveryDate,
  RentalDuration,
  rentalPeriodLabel,
  rentalPeriodSuffix,
  rentalUnitPrice,
} from '@/lib/rental';
import { CalendarPicker } from './workspace/calendar';
import { getCalendarDays, toLocalDate } from './workspace/data';
import { WorkspaceHeader } from './workspace/header';

type CheckoutPageProps = {
  locationId: LocationId;
  deliveryDate: string;
  lines: CartLine[];
  itemsParam: string;
  currency: CurrencyCode;
  duration: RentalDuration;
};

const paymentOptions: Array<{
  id: string;
  label: string;
  Icon: LucideIcon;
}> = [
  {
    id: 'card',
    label: 'Card hold',
    Icon: CreditCard,
  },
  {
    id: 'bank',
    label: 'Bank transfer',
    Icon: ShieldCheck,
  },
  {
    id: 'onsite',
    label: 'Pay on delivery',
    Icon: Truck,
  },
];

const receiveOptions: Array<{
  id: string;
  label: string;
  description: string;
  Icon: LucideIcon;
}> = [
  {
    id: 'delivery',
    label: 'Deliver to my address',
    description: 'Workfrom team handles drop-off and setup at your villa, apartment, or office.',
    Icon: Truck,
  },
  {
    id: 'pickup',
    label: 'Pickup from hub',
    description: 'Reserve the items now and collect them from the nearest operations hub.',
    Icon: PackageCheck,
  },
];

export function CheckoutPage({
  locationId,
  deliveryDate,
  lines,
  itemsParam,
  currency,
  duration,
}: CheckoutPageProps) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [receiveMethod, setReceiveMethod] = useState('delivery');
  const [activeDeliveryDate, setActiveDeliveryDate] = useState(deliveryDate);
  const [confirmed, setConfirmed] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() =>
    toLocalDate(deliveryDate),
  );
  const datePickerRef = useRef<HTMLDivElement | null>(null);
  const currencyPickerRef = useRef<HTMLDivElement | null>(null);
  const minimumDate = getMinimumDeliveryDate();
  const location = locations[locationId];
  const subtotal = cartSubtotal(lines, duration);
  const serviceFee = lines.length > 0 ? Math.max(8, Math.round(subtotal * 0.08)) : 0;
  const deliveryFee = lines.length > 0 && receiveMethod === 'delivery' ? 12 : 0;
  const total = subtotal + serviceFee + deliveryFee;
  const calendarDays = getCalendarDays(calendarMonth);
  const workspaceHref = useMemo(() => {
    const params = new URLSearchParams({
      location: locationId,
      deliveryDate: activeDeliveryDate,
      currency,
      duration,
    });

    if (itemsParam) {
      params.set('items', itemsParam);
    }

    return `/workspace?${params.toString()}`;
  }, [activeDeliveryDate, currency, duration, itemsParam, locationId]);

  const checkoutHref = useCallback(
    (next: {
      location?: LocationId;
      deliveryDate?: string;
      currency?: CurrencyCode;
      duration?: RentalDuration;
    }) => {
      const params = new URLSearchParams({
        location: next.location ?? locationId,
        deliveryDate: next.deliveryDate ?? activeDeliveryDate,
        currency: next.currency ?? currency,
        duration: next.duration ?? duration,
      });

      if (itemsParam) {
        params.set('items', itemsParam);
      }

      return `/checkout?${params.toString()}`;
    },
    [activeDeliveryDate, currency, duration, itemsParam, locationId],
  );

  useEffect(() => {
    window.history.replaceState(null, '', checkoutHref({}));
  }, [checkoutHref]);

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

  function moveCalendarMonth(direction: -1 | 1) {
    setCalendarMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + direction, 1, 12),
    );
  }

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
        workspaceHref={checkoutHref}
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

      <div className="relative z-10 mx-auto grid max-w-6xl gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section className="grid gap-5">
          <Link
            href={workspaceHref}
            className="flex w-fit items-center gap-2 text-xs font-bold uppercase text-[#7b5a2e] hover:text-[#24170c]"
          >
            <ArrowLeft className="size-4" />
            Back to workspace
          </Link>

          {confirmed && (
            <div className="rounded-sm border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
              <div className="grid size-11 shrink-0 place-items-center rounded-full bg-emerald-400 text-black">
                <Check className="size-5" />
              </div>
              <div>
                <h1 className="display-serif text-2xl uppercase">
                  Order reserved
                </h1>
                <p className="mt-2 text-sm leading-6 text-emerald-900/70">
                  Mock payment approved. Your concierge setup request for{' '}
                  {location.label} is ready for confirmation by the Workfrom
                  operations team.
                </p>
              </div>
            </div>
          )}

          <div className="rounded-sm border border-[#7b5a2e]/12 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-[#9a6f32]">
              Step Reservasi
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-4">
              {['Cart', 'Receive', 'Payment', 'Confirm'].map((step, index) => (
                <div
                  key={step}
                  className="rounded-sm border border-[#7b5a2e]/12 bg-[#fbf7ef] p-4"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-[#b99155] text-xs font-black text-white">
                    {index + 1}
                  </span>
                  <p className="mt-3 text-sm font-black">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-[#7b5a2e]/12 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-[#9a6f32]">
              How do you want to receive your order?
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {receiveOptions.map(({ id, label, description, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setReceiveMethod(id)}
                  className={`rounded-sm border p-4 text-left transition ${
                    receiveMethod === id
                      ? 'border-[#b99155] bg-[#fbf1de]'
                      : 'border-[#7b5a2e]/12 bg-white hover:border-[#b99155]/60'
                  }`}
                >
                  <Icon className="mb-4 size-5 text-[#9a6f32]" />
                  <span className="text-sm font-black">{label}</span>
                  <span className="mt-2 block text-xs leading-5 text-[#6f5a42]">
                    {description}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-xs font-bold uppercase text-[#7b5a2e]">
                  Full name
                </span>
                <input
                  className="rounded-sm border border-[#7b5a2e]/14 bg-[#fbf7ef] px-4 py-3 outline-none focus:border-[#b99155]"
                  placeholder="Alex Morgan"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-xs font-bold uppercase text-[#7b5a2e]">
                  Email
                </span>
                <input
                  className="rounded-sm border border-[#7b5a2e]/14 bg-[#fbf7ef] px-4 py-3 outline-none focus:border-[#b99155]"
                  placeholder="alex@company.com"
                  type="email"
                />
              </label>
              <label className="grid gap-2 md:col-span-2">
                <span className="text-xs font-bold uppercase text-[#7b5a2e]">
                  Address or pickup note
                </span>
                <textarea
                  className="min-h-28 resize-none rounded-sm border border-[#7b5a2e]/14 bg-[#fbf7ef] px-4 py-3 outline-none focus:border-[#b99155]"
                  placeholder="Villa, coworking space, or apartment address"
                />
              </label>
            </div>
          </div>

          <div className="rounded-sm border border-[#7b5a2e]/12 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-[#9a6f32]">
              Payment options
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {paymentOptions.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPaymentMethod(id)}
                  className={`rounded-sm border p-4 text-left transition ${
                    paymentMethod === id
                      ? 'border-[#b99155] bg-[#fbf1de]'
                      : 'border-[#7b5a2e]/12 bg-white hover:border-[#b99155]/60'
                  }`}
                >
                  <Icon className="mb-4 size-5 text-[#9a6f32]" />
                  <span className="text-sm font-bold">{label}</span>
                  <span className="mt-2 block text-xs leading-5 text-[#6f5a42]">
                    Dummy payment method for prototype checkout.
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-[#7b5a2e]/12 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-[#9a6f32]">
              WhatsApp number
            </p>
            <label className="mt-5 grid gap-2">
              <span className="text-xs font-bold uppercase text-[#7b5a2e]">
                Operations contact
              </span>
              <input
                className="rounded-sm border border-[#7b5a2e]/14 bg-[#fbf7ef] px-4 py-3 outline-none focus:border-[#b99155]"
                placeholder="+62 812 3456 7890"
                type="tel"
              />
            </label>
          </div>
        </section>

        <aside className="h-fit rounded-sm border border-[#7b5a2e]/12 bg-white p-5 shadow-sm lg:sticky lg:top-6">
          <p className="text-xs font-bold uppercase text-[#9a6f32]">
            Price breakdown
          </p>
          <h2 className="mt-1 text-3xl font-black">
            {cartItemCount(lines)} items
          </h2>

          <div className="mt-5 grid gap-3">
            <div className="rounded-sm border border-[#7b5a2e]/12 bg-[#fbf7ef] p-4">
              <p className="flex items-center gap-2 text-sm font-bold">
                <MapPin className="size-4 text-[#9a6f32]" />
                {location.label}, {location.country}
              </p>
              <p className="mt-2 text-xs text-[#6f5a42]">
                Delivery {formatDateLabel(activeDeliveryDate)}
              </p>
              <p className="mt-1 flex items-center gap-2 text-xs text-[#6f5a42]">
                <Home className="size-3.5 text-[#9a6f32]" />
                {rentalPeriodLabel(duration)}
              </p>
            </div>

            {lines.length === 0 ? (
              <p className="rounded-sm border border-[#7b5a2e]/12 bg-[#fbf7ef] p-4 text-sm text-[#6f5a42]">
                No rental items in this checkout URL.
              </p>
            ) : (
              lines.map((line) => (
                <div
                  key={line.id}
                  className="flex items-start justify-between gap-4 border-b border-[#7b5a2e]/10 pb-3"
                >
                  <div>
                    <p className="text-sm font-bold">{line.name}</p>
                    <p className="mt-1 text-xs text-[#6f5a42]">
                      {line.quantity} x {formatMoney(rentalUnitPrice(line.pricePerDay, duration), currency)}
                      {rentalPeriodSuffix(duration)}
                    </p>
                  </div>
                  <p className="text-sm font-black text-[#9a6f32]">
                    {formatMoney(rentalUnitPrice(line.pricePerDay, duration) * line.quantity, currency)}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="mt-5 grid gap-3 text-sm">
            <div className="flex justify-between text-[#6f5a42]">
              <span>Subtotal</span>
              <span>{formatMoney(subtotal, currency)}</span>
            </div>
            <div className="flex justify-between text-[#6f5a42]">
              <span>Service fee</span>
              <span>{formatMoney(serviceFee, currency)}</span>
            </div>
            <div className="flex justify-between text-[#6f5a42]">
              <span>Delivery</span>
              <span>{formatMoney(deliveryFee, currency)}</span>
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between border-t border-[#7b5a2e]/12 pt-5">
            <p className="text-sm text-[#6f5a42]">Total due today</p>
            <p className="text-4xl font-black">{formatMoney(total, currency)}</p>
          </div>

          <button
            onClick={() => setConfirmed(true)}
            disabled={lines.length === 0}
            className="premium-button mt-5 w-full rounded-sm px-5 py-4 text-sm font-black uppercase disabled:cursor-not-allowed disabled:opacity-45"
          >
            Confirm mock payment
          </button>
        </aside>
      </div>

      {dateOpen && (
        <div
          className="fixed inset-0 z-[220] bg-black/48 md:hidden"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setDateOpen(false);
            }
          }}
        >
          <CalendarPicker
            activeDate={activeDeliveryDate}
            calendarDays={calendarDays}
            minimumDate={minimumDate}
            mode="mobile"
            month={calendarMonth}
            onClose={() => setDateOpen(false)}
            onMonthMove={moveCalendarMonth}
            onSelectDate={setActiveDeliveryDate}
          />
        </div>
      )}
    </main>
  );
}
