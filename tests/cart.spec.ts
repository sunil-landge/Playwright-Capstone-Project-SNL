import { test, expect } from "@fixtures/fixtures";
import { data } from "@utils/helpers";

test.describe('Product search and cart', () => {
  test('search for a product and add it to the cart', async ({ productsPage, cartPage }) => {
    await productsPage.open();
    await productsPage.search(data.product.searchTerm);
    await expect(productsPage.productCards.first()).toBeVisible();

    await productsPage.addToCart(data.product.id);
    await cartPage.open();
    await expect(cartPage.cartRows).toHaveCount(1);
  });

  test('remove a product from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(data.product.id);
    await cartPage.open();
    await cartPage.removeFirstItem();
    await cartPage.expectEmpty();
  });
});