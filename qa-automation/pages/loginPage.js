export class LoginPage {
  #emailInput = '#email';
  #password = '#password';
  #loginButton = 'button[type="submit"]';

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  /** @param {string} email @param {string} password */
  async login(email, password) {
    await this.page.fill(this.#emailInput, email);
    await this.page.fill(this.#password, password);
    await this.page.click(this.#loginButton);
  }
}
