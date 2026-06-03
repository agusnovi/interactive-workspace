import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { catalog } from '@/data/catalog';
import { EquipmentCatalogPanel, RentalSummaryPanel } from './panels';
import { categoryLabels } from './data';

describe('workspace panels', () => {
  it('emits search, category, and add actions from the catalog panel', async () => {
    const user = userEvent.setup();
    const onAddItem = vi.fn();
    const onCategoryChange = vi.fn();
    const onSearchChange = vi.fn();
    const products = catalog.filter((product) => product.locations.includes('bali'));

    render(
      <EquipmentCatalogPanel
        activeCategory="all"
        categories={categoryLabels}
        currency="usd"
        duration="week"
        products={products}
        search=""
        onAddItem={onAddItem}
        onCategoryChange={onCategoryChange}
        onSearchChange={onSearchChange}
      />,
    );

    await user.type(screen.getByPlaceholderText('Search equipment'), 'desk');
    await user.click(screen.getByRole('button', { name: 'Monitors' }));
    await user.click(screen.getByRole('button', { name: /Atlas Standing Desk/i }));

    expect(onSearchChange).toHaveBeenLastCalledWith('k');
    expect(onCategoryChange).toHaveBeenCalledWith('monitor');
    expect(onAddItem).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'atlas-desk' }),
    );
  });

  it('disables checkout when the rental summary is empty', () => {
    render(
      <RentalSummaryPanel
        checkoutHref="/checkout"
        currency="usd"
        duration="week"
        grouped={{}}
        itemCount={0}
        subtotal={0}
      />,
    );

    expect(screen.getByText('No Equipment Selected Yet.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /continue checkout/i })).toHaveClass(
      'pointer-events-none',
    );
  });
});
