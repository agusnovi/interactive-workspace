import { WorkspacePage } from '@/components/workfrom/workspace-page';
import {
  normalizeCurrency,
  normalizeDate,
  normalizeDuration,
  normalizeLocation,
} from '@/lib/rental';

export default async function WorkspaceRoute({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawItems = Array.isArray(params.items) ? params.items[0] : params.items;

  return (
    <WorkspacePage
      locationId={normalizeLocation(params.location)}
      deliveryDate={normalizeDate(params.deliveryDate)}
      initialItemIds={rawItems?.split(',').filter(Boolean) ?? []}
      currency={normalizeCurrency(params.currency)}
      duration={normalizeDuration(params.duration)}
    />
  );
}
