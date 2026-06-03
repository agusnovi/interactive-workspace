import { LandingPage } from '@/components/workfrom/landing-page';
import {
  normalizeCurrency,
  normalizeDate,
  normalizeDuration,
  normalizeLocation,
} from '@/lib/rental';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  return (
    <LandingPage
      initialLocation={normalizeLocation(params.location)}
      initialDate={normalizeDate(params.deliveryDate)}
      initialCurrency={normalizeCurrency(params.currency)}
      initialDuration={normalizeDuration(params.duration)}
    />
  );
}
