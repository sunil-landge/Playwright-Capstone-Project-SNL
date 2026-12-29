import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { data, TestUser } from '@utils/helpers';


export class LoginPage extends BasePage {
  // Locators: used data-qa attributes
  get loginEmail() { return this.page.locator('[data-qa="login-email"]'); }
  get loginPassword() { return this.page.locator('[data-qa="login-password"]'); }
  get loginButton() { return this.page.locator('[data-qa="login-button"]'); }

  async open() {
    await this.goto('/login');
  }

  async login(email: string, password: string) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  async expectLoginError() {
    await expect(this.page.getByText('Your email or password is incorrect!')).toBeVisible();
  }

  // Full registration: step 1 (name + email), step 2 (account details), then continue
  async signup(user: TestUser) {
    await this.open();
    await this.page.locator('[data-qa="signup-name"]').fill(user.name);
    await this.page.locator('[data-qa="signup-email"]').fill(user.email);
    await this.page.locator('[data-qa="signup-button"]').click();

    const a = data.account;
    await this.page.locator('#password').fill(user.password);
    await this.page.locator('#first_name').fill(user.name);
    await this.page.locator('#last_name').fill('Automation');
    await this.page.locator('#address1').fill(a.address);
    await this.page.locator('#country').selectOption(a.country);
    await this.page.locator('#state').fill(a.state);
    await this.page.locator('#city').fill(a.city);
    await this.page.locator('#zipcode').fill(a.zipcode);
    await this.page.locator('#mobile_number').fill(a.mobile);
    await this.page.locator('[data-qa="create-account"]').click();

    // Synchronisation: wait for the server confirmation before continuing
    await expect(this.page.getByText('Account Created!')).toBeVisible();
    await this.page.locator('[data-qa="continue-button"]').click();
  }
}
