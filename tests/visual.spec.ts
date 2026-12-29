import { test, expect } from '@fixtures/fixtures'

test('products page matches its visual baseline', async ({ productsPage, page }) => {
  await productsPage.open();
  await expect(productsPage.productCards.first()).toBeVisible();
  await expect(page).toHaveScreenshot('products.png', {
    fullPage: true,
    maxDiffPixelRatio: 0.02,
    mask: [page.locator('iframe')],
  });
});