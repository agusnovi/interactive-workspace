import { expect, test } from '@playwright/test';

test('workspace keeps item state out of workspace URL and sends it to checkout', async ({ page }) => {
  await page.goto('/workspace?location=bali&currency=usd');

  await page.getByRole('button', { name: /browse categories/i }).click();
  await page.getByPlaceholder('Search equipment').fill('Atlas');
  await page.getByRole('button', { name: /Atlas Standing Desk/i }).click();

  await expect(page).toHaveURL(/\/workspace\?location=bali&deliveryDate=.*&currency=usd$/);

  await page.getByRole('button', { name: /view rental summary/i }).click();
  const checkoutHref = await page
    .getByRole('link', { name: /continue checkout/i })
    .getAttribute('href');

  expect(checkoutHref).toContain('/checkout?');
  expect(checkoutHref).toContain('items=atlas-desk');
});
