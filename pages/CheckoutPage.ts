import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { data } from '@utils/helpers';


export class CheckoutPage extends BasePage {
  // Order validation: the item in the cart must appear on the checkout summary
  async expectItemCount(count: number) {
    await expect(this.cartRows).toHaveCount(count);
  }

  async placeOrder() {
    await this.page.getByRole('link', { name: 'Place Order' }).click();

    const p = data.payment;
    await this.page.locator('[data-qa="name-on-card"]').fill(p.nameOnCard);
    await this.page.locator('[data-qa="card-number"]').fill(p.cardNumber);
    await this.page.locator('[data-qa="cvc"]').fill(p.cvc);
    await this.page.locator('[data-qa="expiry-month"]').fill(p.expiryMonth);
    await this.page.locator('[data-qa="expiry-year"]').fill(p.expiryYear);
    await this.page.locator('[data-qa="pay-button"]').click();
  }

  async expectOrderConfirmed() {
    await expect(this.page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
  }
}
