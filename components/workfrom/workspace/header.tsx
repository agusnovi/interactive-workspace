'use client';

import Link from 'next/link';
import type { ReactNode, RefObject } from 'react';
import { CalendarDays, ChevronDown, User } from 'lucide-react';
import { LocationId } from '@/data/catalog';
import { CurrencyCode, formatDateLabel, RentalDuration } from '@/lib/rental';
import { currencyOptions, locationOptions } from './data';

type WorkspaceHeaderProps = {
  activeDeliveryDate: string;
  currency: CurrencyCode;
  duration: RentalDuration;
  currencyOpen: boolean;
  dateOpen: boolean;
  datePickerRef: RefObject<HTMLDivElement | null>;
  currencyPickerRef: RefObject<HTMLDivElement | null>;
  locationId: LocationId;
  onCurrencyToggle: () => void;
  onDateToggle: () => void;
  workspaceHref: (next: {
    location?: LocationId;
    deliveryDate?: string;
    currency?: CurrencyCode;
    duration?: RentalDuration;
  }) => string;
  calendarPopover?: ReactNode;
};

export function WorkspaceHeader({
  activeDeliveryDate,
  calendarPopover,
  currency,
  duration,
  currencyOpen,
  currencyPickerRef,
  dateOpen,
  datePickerRef,
  locationId,
  onCurrencyToggle,
  onDateToggle,
  workspaceHref,
}: WorkspaceHeaderProps) {
  const activeCurrency = currencyOptions.find((item) => item.code === currency);

  return (
    <header className="relative z-30 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-sm bg-white px-4 py-3">
      <Link
        href="/"
        className="display-serif text-2xl font-black tracking-normal text-[#9a6f32] transition hover:text-[#24170c] md:text-3xl"
      >
        Workfrom
      </Link>

      <div className="flex flex-wrap items-center justify-end gap-2">
        <div className="flex h-9 rounded-full border border-[#7b5a2e]/12 bg-white/54 p-1 shadow-sm">
          {locationOptions.map((option) => (
            <Link
              key={option.id}
              href={workspaceHref({ location: option.id })}
              className={`flex h-6.5 items-center gap-2 rounded-full px-3 text-xs font-bold transition ${
                locationId === option.id
                  ? 'bg-[#b99155] text-white'
                  : 'text-[#4b3926] hover:bg-white/60'
              }`}
            >
              <span aria-hidden="true">{option.flag}</span>
              <span>{option.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex h-9 rounded-full border border-[#7b5a2e]/12 bg-white/54 p-1 shadow-sm">
          {(['week', 'month'] as const).map((option) => (
            <Link
              key={option}
              href={workspaceHref({ duration: option })}
              className={`flex h-6.5 items-center rounded-full px-3 text-xs font-bold transition ${
                duration === option
                  ? 'bg-[#b99155] text-white'
                  : 'text-[#4b3926] hover:bg-white/60'
              }`}
            >
              {option === 'week' ? 'Week' : 'Month'}
            </Link>
          ))}
        </div>

        <div ref={datePickerRef} className="relative">
          <button
            type="button"
            onClick={onDateToggle}
            className="flex h-9 items-center gap-2 rounded-full border border-[#7b5a2e]/12 bg-white/54 px-3 text-xs font-bold text-[#4b3926] shadow-sm"
            aria-expanded={dateOpen}
          >
            <CalendarDays className="size-4 text-[#9a6f32]" />
            <span className="hidden text-xs text-[#6f5a42] sm:inline">
              Date
            </span>
            <span className="text-xs text-[#24170c]">
              {formatDateLabel(activeDeliveryDate)}
            </span>
            <ChevronDown className="size-4" />
          </button>
          {dateOpen && calendarPopover}
        </div>

        <div ref={currencyPickerRef} className="relative">
          <button
            type="button"
            onClick={onCurrencyToggle}
            className="flex h-9 items-center gap-2 rounded-full border border-[#7b5a2e]/12 bg-white/54 px-3 text-xs font-bold text-[#4b3926] shadow-sm"
          >
            <span aria-hidden="true">{activeCurrency?.flag}</span>
            <span className="text-xs" aria-hidden="true">
              {activeCurrency?.label}
            </span>
            <ChevronDown className="size-4" />
          </button>
          {currencyOpen && (
            <div className="absolute right-0 top-12 z-50 w-36 rounded-sm border border-[#7b5a2e]/14 bg-white/86 p-2 shadow-2xl backdrop-blur-xl">
              {currencyOptions.map((option) => (
                <Link
                  key={option.code}
                  href={workspaceHref({ currency: option.code })}
                  className={`flex items-center gap-2 rounded-sm px-3 py-2 text-xs font-bold ${
                    currency === option.code
                      ? 'bg-[#b99155] text-white'
                      : 'text-[#4b3926] hover:bg-[#f3eadc]'
                  }`}
                >
                  <span aria-hidden="true">{option.flag}</span>
                  {option.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/login"
          className="grid size-11 place-items-center rounded-full border border-[#7b5a2e]/12 bg-white/54 text-[#4b3926] shadow-sm transition hover:bg-white/72"
          aria-label="Login"
        >
          <User className="size-5" />
        </Link>
      </div>
    </header>
  );
}
