export class LoginPage {
  #emailInput;
  #passwordInput;
  #loginButton;

  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.#emailInput = page.locator('#email');
    this.#passwordInput = page.locator('#password');
    this.#loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.getByRole('alert');
  }

  async open() {
    await this.page.goto('http://localhost:5173/auth/login');
  }

  /** @param {string} email @param {string} password */
  async login(email, password) {
    await this.#emailInput.fill(email);
    await this.#passwordInput.fill(password);
    await this.#loginButton.click();
  }
}
