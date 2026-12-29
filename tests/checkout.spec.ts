import { test } from "@fixtures/fixtures";
import { data } from "@utils/helpers";

test.describe('Checkout and order placement', () => {
  test('place an order end to end', async ({ productsPage, cartPage, checkoutPage, registeredUser }) => {
    await productsPage.addToCart(data.product.id);
    await cartPage.open();
    await cartPage.proceedToCheckout();

    await checkoutPage.expectItemCount(1);
    await checkoutPage.placeOrder();
    await checkoutPage.expectOrderConfirmed();
  });
});
