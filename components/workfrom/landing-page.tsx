'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  User,
  X,
} from 'lucide-react';
import { LocationId, locations, recentlySearched } from '@/data/catalog';
import {
  CurrencyCode,
  formatDateLabel,
  getMinimumDeliveryDate,
  RentalDuration,
} from '@/lib/rental';

type LandingPageProps = {
  initialLocation: LocationId;
  initialDate: string;
  initialCurrency: CurrencyCode;
  initialDuration: RentalDuration;
};

const currencyOptions: Array<{
  code: CurrencyCode;
  label: string;
  flag: string;
}> = [
  {
    code: 'usd',
    label: 'USD',
    flag: '🇺🇸',
  },
  {
    code: 'idr',
    label: 'IDR',
    flag: '🇮🇩',
  },
  {
    code: 'thb',
    label: 'THB',
    flag: '🇹🇭',
  },
];

const locationOptions: Array<{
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

const weekdayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const mobileWeekdayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toLocalDate(date: string) {
  return new Date(`${date}T12:00:00`);
}

function toDateInputValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

function formatMonth(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function getCalendarDays(month: Date) {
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

export function LandingPage({
  initialLocation,
  initialDate,
  initialCurrency,
  initialDuration,
}: LandingPageProps) {
  const minimumDate = getMinimumDeliveryDate();
  const [location, setLocation] = useState<LocationId>(initialLocation);
  const [deliveryDate, setDeliveryDate] = useState(initialDate);
  const [currency, setCurrency] = useState<CurrencyCode>(initialCurrency);
  const [duration, setDuration] = useState<RentalDuration>(initialDuration);
  const [dateOpen, setDateOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() =>
    toLocalDate(initialDate),
  );
  const currencyRef = useRef<HTMLDivElement | null>(null);
  const calendarRef = useRef<HTMLDivElement | null>(null);
  const calendarSheetRef = useRef<HTMLDivElement | null>(null);

  const href = useMemo(() => {
    const params = new URLSearchParams({
      location,
      deliveryDate,
      currency,
      duration,
    });

    return `/workspace?${params.toString()}`;
  }, [currency, deliveryDate, duration, location]);

  const activeLocation = locations[location];
  const activeCurrency = currencyOptions.find((item) => item.code === currency);
  const calendarDays = getCalendarDays(calendarMonth);

  function moveCalendarMonth(direction: -1 | 1) {
    setCalendarMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + direction, 1, 12),
    );
  }

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (currencyRef.current && !currencyRef.current.contains(target)) {
        setCurrencyOpen(false);
      }

      if (calendarRef.current && !calendarRef.current.contains(target)) {
        if (
          calendarSheetRef.current &&
          calendarSheetRef.current.contains(target)
        ) {
          return;
        }

        setDateOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <main className="relative h-svh overflow-hidden bg-[#080705] text-[#f8f3e7]">
      <video
        key={activeLocation.video}
        className="absolute inset-0 h-full w-full object-cover"
        src={activeLocation.video}
        poster={activeLocation.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="cinematic-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.05]" />

      <header className="relative z-20 flex h-16 items-center justify-between px-4 md:h-24 md:px-10">
        <div className="display-serif text-2xl font-semibold tracking-normal text-[#fff2c8] drop-shadow-[0_1px_0_rgba(64,36,6,0.35)] md:text-3xl">
          Workfrom
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <Link
            href="/how-it-works"
            className="hidden h-9 items-center rounded-full border border-[#fff3d0]/70 bg-[#fff3d0]/74 px-3 text-xs font-semibold capitalize tracking-normal text-[#2d1906] shadow-[0_8px_24px_rgba(0,0,0,0.14)] transition hover:bg-[#ffe8a1] sm:inline-flex"
          >
            How It Works
          </Link>
          <div ref={currencyRef} className="relative">
            <button
              type="button"
              onClick={() => setCurrencyOpen((open) => !open)}
              className="fine-border flex h-9 min-w-9 items-center justify-center rounded-full border-[#fff3d0]/70 bg-[#fff3d0]/74 px-3 text-xs font-bold tracking-normal text-[#2d1906] shadow-[0_8px_24px_rgba(0,0,0,0.14)] transition hover:border-[#f4c36f]/70"
              aria-label="Select currency"
              aria-expanded={currencyOpen}
            >
              <span className="text-xs leading-none" aria-hidden="true">
                {activeCurrency?.flag}
              </span>
              <span className="ml-2 hidden text-xs font-semibold leading-none md:inline">
                {activeCurrency?.label}
              </span>
            </button>
            {currencyOpen && (
              <div className="absolute right-0 top-[46px] w-40 rounded-sm border border-[#f4c36f]/32 bg-[#110d08]/90 p-2 shadow-2xl backdrop-blur-xl">
                {currencyOptions.map(({ code, flag, label }) => (
                  <button
                    key={code}
                    onClick={() => {
                      setCurrency(code);
                      setCurrencyOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-xs font-bold tracking-normal ${
                      currency === code
                        ? 'bg-[#f4c36f] text-[#100b05]'
                        : 'text-[#f8f3e7]/72 hover:bg-white/10'
                    }`}
                  >
                    <span className="text-xs leading-none" aria-hidden="true">
                      {flag}
                    </span>
                    <span className="text-xs leading-none">{label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link
            href="/login"
            aria-label="Login"
            className="fine-border grid size-11 place-items-center rounded-full bg-[#fff2c8]/72 text-[#211204] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition hover:border-[#f4c36f]/70"
          >
            <User className="size-5" />
          </Link>
        </div>
      </header>

      <section className="relative z-10 grid h-[calc(100svh-4rem)] grid-cols-1 content-between gap-3 px-4 pb-3 md:h-[calc(100svh-6rem)] md:grid-cols-[minmax(0,1fr)_minmax(340px,420px)] md:gap-12 md:px-10 md:pb-7">
        <div className="flex max-w-5xl flex-col justify-center md:pb-12">
          <p className="mb-2 max-w-fit border-l-2 border-[#d6a75f] pl-3 text-[0.62rem] font-bold text-[#d6a75f] md:mb-5 md:text-xs">
            Weekly And Monthly Workspace Equipment Rental
          </p>
          <h1 className="hero-headline text-balance text-[2.25rem] font-black leading-[0.9] tracking-normal text-[#fff3d2] sm:text-[2.8rem] md:text-[6.2rem] xl:text-[7.4rem]">
            Rent Your Work Setup{' '}
            <span className="block text-[#ffe08b] md:inline">
              In{' '}
              <span key={location} className="fade-location inline-block">
                {activeLocation.label}
              </span>
            </span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-semibold leading-5 text-[#fff8df] drop-shadow-[0_2px_14px_rgba(0,0,0,0.82)] md:mt-6 md:text-lg md:leading-7">
            Delivered Desks, Chairs, Monitors, And Call Gear For Weekly Or
            Monthly Rental In Bali And Chiang Mai.
          </p>
        </div>

        <div className="relative z-30 grid content-end gap-3 md:content-center md:gap-5">
          <div className="grid gap-3 md:gap-5">
            <div className="relative z-20 grid gap-3 rounded-sm bg-black/18 px-3 py-3 backdrop-blur-sm md:gap-5 md:px-4 md:py-5">
              <div className="grid gap-2 pb-3 md:gap-3 md:pb-4">
                <span className="text-[0.68rem] font-black text-[#f4c36f]">
                  Rental Location
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {locationOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setLocation(option.id)}
                      className={`flex min-h-12 items-center gap-2 rounded-sm px-2 py-2 text-left transition md:min-h-16 md:gap-3 md:px-3 md:py-3 ${
                        location === option.id
                          ? 'bg-[#fff0c8]/18 text-[#fff6dc]'
                          : 'bg-black/8 text-[#fff6dc]/78 hover:bg-white/10'
                      }`}
                    >
                      <span className="text-xl md:text-2xl" aria-hidden="true">
                        {option.flag}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-black md:text-base">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[0.6rem] font-bold text-[#fff0c8]/58 md:text-[0.68rem]">
                          {option.country}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-2 border-t border-[#fff0c8]/12 pt-3 md:gap-3 md:pt-4">
                <span className="text-[0.68rem] font-black text-[#f4c36f]">
                  Rental Duration
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['week', 'month'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setDuration(option)}
                      className={`min-h-11 rounded-sm px-3 py-2 text-left text-xs font-black transition md:min-h-12 md:text-sm ${
                        duration === option
                          ? 'bg-[#fff0c8]/18 text-[#fff6dc]'
                          : 'bg-black/8 text-[#fff6dc]/78 hover:bg-white/10'
                      }`}
                    >
                      {option === 'week' ? 'Per Week' : 'Per Month'}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={calendarRef} className="relative grid gap-2 md:pb-0">
                <span className="text-[0.68rem] font-black text-[#f4c36f]">
                  Start Delivery Date
                </span>
                <button
                  type="button"
                  onClick={() => setDateOpen((open) => !open)}
                  className="flex items-center justify-between py-1.5 text-left md:py-2"
                >
                  <span className="flex items-center gap-2 text-xs font-black text-[#fff6dc] md:gap-3 md:text-base">
                    <CalendarDays className="size-5 text-[#f4c36f] md:size-6" />
                    {formatDateLabel(deliveryDate)}
                  </span>
                  <ChevronDown className="size-5 text-[#fff6dc]/76" />
                </button>
                {dateOpen && (
                  <div className="absolute left-0 right-0 top-full z-[200] mt-2 hidden rounded-sm border border-[#f4c36f]/35 bg-[#120e08]/94 p-3 shadow-2xl backdrop-blur-xl md:mt-3 md:block md:p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => moveCalendarMonth(-1)}
                        className="grid size-8 place-items-center rounded-full bg-white/10 text-[#fff6dc]"
                        aria-label="Previous month"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <p className="text-sm font-black text-[#fff6dc]">
                        {formatMonth(calendarMonth)}
                      </p>
                      <button
                        type="button"
                        onClick={() => moveCalendarMonth(1)}
                        className="grid size-8 place-items-center rounded-full bg-white/10 text-[#fff6dc]"
                        aria-label="Next month"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {weekdayLabels.map((label, index) => (
                        <div
                          key={`${label}-${index}`}
                          className="py-0.5 text-[0.6rem] font-black text-[#f4c36f] md:py-1 md:text-[0.65rem]"
                        >
                          {label}
                        </div>
                      ))}
                      {calendarDays.map((date, index) => {
                        const disabled = !date || date < minimumDate;
                        const selected = date === deliveryDate;

                        return (
                          <button
                            key={date ?? `empty-${index}`}
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                              if (!date) return;
                              setDeliveryDate(date);
                              setDateOpen(false);
                            }}
                            className={`aspect-square rounded-sm text-xs font-black transition md:text-sm ${
                              selected
                                ? 'bg-[#f4c36f] text-[#100b05]'
                                : 'text-[#fff6dc] hover:bg-white/12'
                            } ${
                              disabled
                                ? 'cursor-not-allowed opacity-20 hover:bg-transparent'
                                : ''
                            }`}
                          >
                            {date ? toLocalDate(date).getDate() : ''}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-3 text-xs text-[#fff0c8]/56">
                      Earliest Delivery Is H+1 From Today.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <Link
              href={href}
              className="rental-quote-button group relative z-10 flex w-full items-center justify-center gap-3 rounded-sm px-5 py-4 text-sm font-black md:py-5 md:text-base"
            >
              Build My Rental Quote
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <p className="text-[0.68rem] font-semibold leading-4 text-[#fff8df] drop-shadow-[0_2px_12px_rgba(0,0,0,0.72)] md:text-xs md:leading-5">
              {activeLocation.deliveryNote}
            </p>
          </div>
        </div>

        <div className="col-span-1 flex min-w-0 items-center gap-2 overflow-hidden border-t border-[#fff0c8]/18 pt-2 md:col-span-2 md:gap-3 md:pt-3">
          <p className="flex h-8 shrink-0 items-center gap-2 rounded-full border border-[#f4c36f]/30 bg-black/12 px-3 text-[0.58rem] font-black text-[#f4c36f] md:h-9 md:px-4 md:text-[0.68rem]">
            <Search className="size-3.5" />
            Recent Quotes
          </p>
          <div className="hide-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto overflow-y-hidden md:gap-3">
            {recentlySearched.map((item) => (
              <Link
                key={`${item.location}-${item.date}`}
                href={`/workspace?location=${
                  item.location === 'Chiang Mai' ? 'chiang-mai' : 'bali'
                }&deliveryDate=${item.date}&currency=${currency}&duration=${duration}`}
                className="flex h-8 shrink-0 items-center rounded-full border border-[#fff0c8]/18 bg-black/18 px-3 text-[0.68rem] text-[#fff6dc]/82 backdrop-blur-sm transition hover:border-[#f4c36f]/60 md:h-9 md:px-4 md:text-xs"
              >
                <span className="font-black text-[#fff6dc]">
                  {item.location}
                </span>
                <span className="mx-2 text-[#f4c36f]">/</span>
                {formatDateLabel(item.date)}
                <span className="mx-2 text-[#f4c36f]">/</span>
                {item.items} Rental Items
              </Link>
            ))}
          </div>
        </div>
      </section>

      {dateOpen && (
        <div
          ref={calendarSheetRef}
          className="fixed inset-0 z-[220] bg-black/48 md:hidden"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setDateOpen(false);
            }
          }}
        >
          <div className="mobile-calendar-sheet absolute inset-x-0 bottom-0 flex max-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-t-[28px] border border-[#f4c36f]/35 bg-[#120e08]/96 text-[#fff6dc] shadow-[0_-24px_70px_rgba(0,0,0,0.46)] backdrop-blur-xl">
            <div className="mx-auto mt-2 h-1.5 w-20 rounded-full bg-[#fff0c8]/38" />

            <div className="px-5 pb-4 pt-7">
              <button
                type="button"
                onClick={() => setDateOpen(false)}
                className="grid size-10 place-items-center text-[#fff6dc]/82"
                aria-label="Close calendar"
              >
                <X className="size-8 stroke-[1.7]" />
              </button>
              <h2 className="mt-7 text-3xl font-black tracking-normal text-[#fff6dc]">
                Select Delivery Date
              </h2>
            </div>

            <div className="grid grid-cols-7 border-b border-[#fff0c8]/12 px-5 pb-5 text-center">
              {mobileWeekdayLabels.map((label) => (
                <div
                  key={`mobile-weekday-${label}`}
                  className="text-sm font-black text-[#f4c36f]"
                >
                  {label}
                </div>
              ))}
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6">
              <div className="mb-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => moveCalendarMonth(-1)}
                  className="grid size-9 place-items-center rounded-full bg-white/10 text-[#fff6dc]"
                  aria-label="Previous month"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <p className="text-2xl font-black text-[#fff6dc]">
                  {formatMonth(calendarMonth)}
                </p>
                <button
                  type="button"
                  onClick={() => moveCalendarMonth(1)}
                  className="grid size-9 place-items-center rounded-full bg-white/10 text-[#fff6dc]"
                  aria-label="Next month"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {calendarDays.map((date, index) => {
                  const disabled = !date || date < minimumDate;
                  const selected = date === deliveryDate;

                  return (
                    <button
                      key={date ?? `mobile-empty-${index}`}
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        if (!date) return;
                        setDeliveryDate(date);
                      }}
                      className={`aspect-square rounded-sm text-xs font-black transition ${
                        selected
                          ? 'bg-[#f4c36f] text-[#100b05]'
                          : 'text-[#fff6dc] hover:bg-white/12'
                      } ${
                        disabled
                          ? 'cursor-not-allowed opacity-20 hover:bg-transparent'
                          : ''
                      }`}
                    >
                      {date ? toLocalDate(date).getDate() : ''}
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-sm font-medium text-[#fff0c8]/56">
                Earliest Delivery Is H+1 From Today.
              </p>
            </div>

            <div className="border-t border-[#fff0c8]/12 bg-[#120e08]/96 px-5 py-5 shadow-[0_-12px_24px_rgba(0,0,0,0.26)]">
              <button
                type="button"
                onClick={() => setDateOpen(false)}
                className="premium-button h-14 w-full rounded-sm text-lg font-black"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
