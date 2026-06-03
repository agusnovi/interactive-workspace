'use client';

import { CalendarPicker } from './calendar';

type MobileDateSheetProps = {
  activeDate: string;
  calendarDays: Array<string | null>;
  month: Date;
  minimumDate: string;
  open: boolean;
  onClose: () => void;
  onMonthMove: (direction: -1 | 1) => void;
  onSelectDate: (date: string) => void;
};

export function MobileDateSheet({
  activeDate,
  calendarDays,
  month,
  minimumDate,
  open,
  onClose,
  onMonthMove,
  onSelectDate,
}: MobileDateSheetProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[220] bg-black/48 md:hidden"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <CalendarPicker
        activeDate={activeDate}
        calendarDays={calendarDays}
        minimumDate={minimumDate}
        mode="mobile"
        month={month}
        onClose={onClose}
        onMonthMove={onMonthMove}
        onSelectDate={onSelectDate}
      />
    </div>
  );
}
