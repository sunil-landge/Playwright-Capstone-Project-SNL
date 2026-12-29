import { test as baseTest } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { ContactPage } from '@pages/ContactPage';
import { CartPage } from '@pages/CartPage';
import { CheckoutPage } from '@pages/CheckoutPage';
import { ProductsPage } from '@pages/ProductsPage';
import { newUser, TestUser } from '@utils/helpers';

// Custom fixtures
type TestPages = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  contactPage: ContactPage;
  registeredUser: TestUser;
};

export const test = baseTest.extend<TestPages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  contactPage: async ({ page }, use) => use(new ContactPage(page)),

  // Registers a new user through the UI; the user is left logged in
  registeredUser: async ({ loginPage }, use) => {
    const user = newUser();
    await loginPage.signup(user);
    await use(user);
  },
});

export { expect } from '@playwright/test';