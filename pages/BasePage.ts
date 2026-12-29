import { Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  get cartRows() {
    return this.page.locator('tr[id^="product-"]');
  }

  async goto(path: string) {
    await this.page.goto(path);
  }

  async logout() {
    await this.page.locator('a[href="/logout"]').click();
  }

  async expectLoggedIn(name: string) {
    await expect(this.page.getByText(`Logged in as ${name}`)).toBeVisible();
  }

  async expectLoggedOut() {
    await expect(this.page.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
  }
}