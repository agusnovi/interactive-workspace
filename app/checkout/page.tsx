import { CheckoutPage } from '@/components/workfrom/checkout-page';
import {
  normalizeCurrency,
  normalizeDate,
  normalizeDuration,
  normalizeLocation,
  parseCart,
} from '@/lib/rental';

export default async function CheckoutRoute({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawItems = Array.isArray(params.items) ? params.items[0] : params.items;

  return (
    <CheckoutPage
      locationId={normalizeLocation(params.location)}
      deliveryDate={normalizeDate(params.deliveryDate)}
      lines={parseCart(params.items)}
      itemsParam={rawItems ?? ''}
      currency={normalizeCurrency(params.currency)}
      duration={normalizeDuration(params.duration)}
    />
  );
}
