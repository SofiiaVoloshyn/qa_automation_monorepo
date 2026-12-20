import {Page, Locator} from '@playwright/test'

interface loginPageInterface {
  emailInput: string;
  password: string;
  loginButton: string;
  page: Page;
  login(email: string, password: string): Promise<void>
}

export class LoginPage implements loginPageInterface {
  emailInput = '#email';
  password = '#password';
  loginButton = 'button[type="submit"]';
  page: Page
  /** @param {import('@playwright/test').Page} page */
  constructor(page: Page) {
    this.page = page;
  }

  /** @param {string} email @param {string} password */
  async login(email: string, password: string): Promise<void> {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.password, password);
    await this.page.click(this.loginButton);
  }
}
