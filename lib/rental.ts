import { CartLine, LocationId, Product, catalog, locations } from '@/data/catalog';

export type CurrencyCode = 'usd' | 'idr' | 'thb';
export type RentalDuration = 'week' | 'month';

const currencies: Record<
  CurrencyCode,
  {
    locale: string;
    code: 'USD' | 'IDR' | 'THB';
    rate: number;
  }
> = {
  usd: {
    locale: 'en-US',
    code: 'USD',
    rate: 1,
  },
  idr: {
    locale: 'id-ID',
    code: 'IDR',
    rate: 16200,
  },
  thb: {
    locale: 'th-TH',
    code: 'THB',
    rate: 36,
  },
};

export function normalizeLocation(value?: string | string[] | null): LocationId {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === 'chiang-mai' ? 'chiang-mai' : 'bali';
}

export function normalizeCurrency(value?: string | string[] | null): CurrencyCode {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === 'idr' || raw === 'thb') {
    return raw;
  }

  return 'usd';
}

export function normalizeDuration(value?: string | string[] | null): RentalDuration {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === 'month' ? 'month' : 'week';
}

export function getMinimumDeliveryDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function normalizeDate(value?: string | string[] | null) {
  const raw = Array.isArray(value) ? value[0] : value;
  const minimumDate = getMinimumDeliveryDate();

  if (raw && /^\d{4}-\d{2}-\d{2}$/.test(raw) && raw >= minimumDate) {
    return raw;
  }

  return minimumDate;
}

export function formatLocation(locationId: LocationId) {
  return locations[locationId].label;
}

export function formatMoney(value: number, currency: CurrencyCode = 'usd') {
  const config = currencies[currency];

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.code,
    maximumFractionDigits: 0,
  }).format(value * config.rate);
}

export function formatDateLabel(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00`));
}

export function rentalUnitPrice(pricePerDay: number, duration: RentalDuration) {
  return pricePerDay * (duration === 'month' ? 28 : 7);
}

export function rentalPeriodLabel(duration: RentalDuration) {
  return duration === 'month' ? 'Monthly Rent' : 'Weekly Rent';
}

export function rentalPeriodSuffix(duration: RentalDuration) {
  return duration === 'month' ? '/month' : '/week';
}

export function getCatalogForLocation(locationId: LocationId) {
  return catalog.filter((item) => item.locations.includes(locationId));
}

export function encodeCart(items: Product[]) {
  const ids = items.map((item) => item.id);
  return ids.length ? ids.join(',') : '';
}

export function parseCart(itemsParam?: string | string[] | null): CartLine[] {
  const raw = Array.isArray(itemsParam) ? itemsParam[0] : itemsParam;
  if (!raw) {
    return [];
  }

  const ids = raw.split(',').filter(Boolean);
  const counts = ids.reduce<Record<string, number>>((acc, id) => {
    acc[id] = (acc[id] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([id, quantity]) => {
      const item = catalog.find((product) => product.id === id);
      if (!item) {
        return null;
      }

      return {
        ...item,
        quantity,
      };
    })
    .filter((line): line is CartLine => Boolean(line));
}

export function cartSubtotal(lines: CartLine[], duration: RentalDuration = 'week') {
  return lines.reduce(
    (sum, item) => sum + rentalUnitPrice(item.pricePerDay, duration) * item.quantity,
    0,
  );
}

export function cartItemCount(lines: CartLine[]) {
  return lines.reduce((sum, item) => sum + item.quantity, 0);
}
