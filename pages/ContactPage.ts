import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { acceptNextDialog, ContactCase } from '../utils/helpers';

export class ContactPage extends BasePage {
  async open() {
    await this.goto('/contact_us');
  }

  async submit(cdata: ContactCase) {
    await this.page.locator('[data-qa="name"]').fill(cdata.name);
    await this.page.locator('[data-qa="email"]').fill(cdata.email);
    await this.page.locator('[data-qa="subject"]').fill(cdata.subject);
    await this.page.locator('[data-qa="message"]').fill(cdata.message);
    acceptNextDialog(this.page);
    await this.page.locator('[data-qa="submit-button"]').click();
  }

  async expectSuccess() {
    await expect(this.page.locator('#contact-page').getByText('Success! Your details have been submitted successfully.')).toBeVisible();
  }
}
