import { describe, expect, it, vi } from 'vitest';
import { catalog } from '@/data/catalog';
import {
  buildCheckoutHref,
  buildWorkspaceHref,
  buildBlueprintRoom,
  filterCatalog,
  groupPlacedItems,
  makePlacedItem,
  makePlacedItemsFromIds,
  workspaceSubtotal,
} from './data';

describe('workspace data helpers', () => {
  it('filters catalog by category and search text', () => {
    const baliCatalog = catalog.filter((product) =>
      product.locations.includes('bali'),
    );

    expect(filterCatalog(baliCatalog, 'monitor', '').map((item) => item.id)).toEqual([
      'wide-monitor',
    ]);
    expect(filterCatalog(baliCatalog, 'all', 'mic array').map((item) => item.id)).toEqual([
      'sonic-bar',
    ]);
  });

  it('builds a blueprint room from placed items only', () => {
    vi.stubGlobal('crypto', {
      randomUUID: () => 'test-id',
    });
    const product = catalog.find((item) => item.id === 'atlas-desk');

    if (!product) {
      throw new Error('Missing atlas-desk fixture');
    }

    const room = buildBlueprintRoom(
      { width: 6.8, height: 4.1 },
      [makePlacedItem(product, 0)],
    );

    expect(room.items).toHaveLength(1);
    expect(room.items[0]).toMatchObject({
      item_name: 'atlas-desk-test-id',
      description: 'Atlas Standing Desk',
      fixed: false,
    });
    expect(room.items.some((item) => item.description === 'Default wall window')).toBe(false);
  });

  it('creates placed items, groups quantities, and totals rental pricing', () => {
    vi.stubGlobal('crypto', {
      randomUUID: vi
        .fn()
        .mockReturnValueOnce('desk-id')
        .mockReturnValueOnce('chair-id')
        .mockReturnValueOnce('desk-id-2'),
    });

    const items = makePlacedItemsFromIds(
      ['atlas-desk', 'aeron-chair', 'atlas-desk', 'missing-product'],
      catalog,
    );
    const grouped = groupPlacedItems(items);

    expect(items.map((item) => item.instanceId)).toEqual([
      'atlas-desk-desk-id',
      'aeron-chair-chair-id',
      'atlas-desk-desk-id-2',
    ]);
    expect(grouped['atlas-desk'].quantity).toBe(2);
    expect(grouped['aeron-chair'].quantity).toBe(1);
    expect(workspaceSubtotal(items, 'week')).toBe(357);
  });

  it('builds workspace and checkout hrefs from rental state', () => {
    vi.stubGlobal('crypto', {
      randomUUID: () => 'test-id',
    });

    const items = makePlacedItemsFromIds(['atlas-desk'], catalog);
    const query = {
      locationId: 'bali' as const,
      deliveryDate: '2026-06-10',
      currency: 'usd' as const,
      duration: 'week' as const,
    };

    expect(buildWorkspaceHref(query)).toBe(
      '/workspace?location=bali&deliveryDate=2026-06-10&currency=usd&duration=week',
    );
    expect(buildWorkspaceHref(query, { currency: 'idr' })).toBe(
      '/workspace?location=bali&deliveryDate=2026-06-10&currency=idr&duration=week',
    );
    expect(buildCheckoutHref(query, items)).toBe(
      '/checkout?location=bali&deliveryDate=2026-06-10&currency=usd&duration=week&items=atlas-desk',
    );
  });
});
