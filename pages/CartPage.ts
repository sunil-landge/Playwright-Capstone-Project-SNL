import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';


export class CartPage extends BasePage {
  async open() {
    await this.goto('/view_cart');
  }

  async removeFirstItem() {
    await this.cartRows.first().locator('a.cart_quantity_delete').click();
  }

  async proceedToCheckout() {
    await this.page.getByText('Proceed To Checkout').click();
  }

  async expectEmpty() {
    await expect(this.page.getByText('Cart is empty!')).toBeVisible();
  }
}
