import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  get searchInput() { return this.page.locator('#search_product'); }
  get searchButton() { return this.page.locator('#submit_search'); }
  get productCards() { return this.page.locator('.features_items .product-image-wrapper'); }

  async open() {
    await this.goto('/products');
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
    await expect(this.page.getByText('Searched Products')).toBeVisible();
  }

  async addToCart(productId: string) {
    await this.goto(`/product_details/${productId}`);
    await this.page.locator('button.cart').click();
    await this.page.locator('#cartModal').getByRole('link', { name: 'View Cart' }).click();
  }
}
