'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { formatMonth, mobileWeekdayLabels, toLocalDate, weekdayLabels } from './data';

type CalendarPickerProps = {
  activeDate: string;
  calendarDays: Array<string | null>;
  month: Date;
  minimumDate: string;
  mode?: 'desktop' | 'mobile';
  onClose?: () => void;
  onMonthMove: (direction: -1 | 1) => void;
  onSelectDate: (date: string) => void;
};

function CalendarGrid({
  activeDate,
  calendarDays,
  minimumDate,
  onSelectDate,
}: Pick<CalendarPickerProps, 'activeDate' | 'calendarDays' | 'minimumDate' | 'onSelectDate'>) {
  return (
    <div className="grid grid-cols-7 gap-1 text-center">
      {calendarDays.map((date, index) => {
        const disabled = !date || date < minimumDate;
        const selected = date === activeDate;

        return (
          <button
            key={date ?? `empty-${index}`}
            type="button"
            disabled={disabled}
            onClick={() => {
              if (!date) return;
              onSelectDate(date);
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
  );
}

export function CalendarPicker({
  activeDate,
  calendarDays,
  month,
  minimumDate,
  mode = 'desktop',
  onClose,
  onMonthMove,
  onSelectDate,
}: CalendarPickerProps) {
  if (mode === 'mobile') {
    return (
      <div className="absolute inset-x-0 bottom-0 flex max-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-t-[28px] border border-[#f4c36f]/35 bg-[#120e08]/96 text-[#fff6dc] shadow-[0_-24px_70px_rgba(0,0,0,0.46)] backdrop-blur-xl">
        <div className="mx-auto mt-2 h-1.5 w-20 rounded-full bg-[#fff0c8]/38" />
        <div className="px-5 pb-4 pt-7">
          <button
            type="button"
            onClick={onClose}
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
            <MonthButton direction={-1} onMonthMove={onMonthMove} />
            <p className="text-2xl font-black text-[#fff6dc]">
              {formatMonth(month)}
            </p>
            <MonthButton direction={1} onMonthMove={onMonthMove} />
          </div>
          <CalendarGrid
            activeDate={activeDate}
            calendarDays={calendarDays}
            minimumDate={minimumDate}
            onSelectDate={onSelectDate}
          />
          <p className="mt-6 text-sm font-medium text-[#fff0c8]/56">
            Earliest Delivery Is H+1 From Today.
          </p>
        </div>
        <div className="border-t border-[#fff0c8]/12 bg-[#120e08]/96 px-5 py-5 shadow-[0_-12px_24px_rgba(0,0,0,0.26)]">
          <button
            type="button"
            onClick={onClose}
            className="premium-button h-14 w-full rounded-xl text-lg font-black"
          >
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute right-0 top-12 z-[200] hidden w-80 rounded-sm border border-[#7b5a2e]/16 bg-[#120e08]/94 p-4 text-[#fff6dc] shadow-2xl backdrop-blur-xl md:block">
      <div className="mb-3 flex items-center justify-between">
        <MonthButton direction={-1} onMonthMove={onMonthMove} />
        <p className="text-sm font-black">{formatMonth(month)}</p>
        <MonthButton direction={1} onMonthMove={onMonthMove} />
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {weekdayLabels.map((label, index) => (
          <div
            key={`${label}-${index}`}
            className="py-1 text-[0.65rem] font-black text-[#f4c36f]"
          >
            {label}
          </div>
        ))}
      </div>
      <CalendarGrid
        activeDate={activeDate}
        calendarDays={calendarDays}
        minimumDate={minimumDate}
        onSelectDate={onSelectDate}
      />
      <p className="mt-3 text-xs text-[#fff0c8]/56">
        Earliest Delivery Is H+1 From Today.
      </p>
    </div>
  );
}

function MonthButton({
  direction,
  onMonthMove,
}: {
  direction: -1 | 1;
  onMonthMove: (direction: -1 | 1) => void;
}) {
  const Icon = direction === -1 ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={() => onMonthMove(direction)}
      className="grid size-8 place-items-center rounded-full bg-white/10 text-[#fff6dc]"
      aria-label={direction === -1 ? 'Previous month' : 'Next month'}
    >
      <Icon className="size-4" />
    </button>
  );
}
