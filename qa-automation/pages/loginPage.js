export class LoginPage {
  #emailInput = '#email';
  #password = '#password';
  #loginButton = 'button[type="submit"]';

  constructor(page) {
    this.page = page;
  }

  async login(email, password) {
    await this.page.fill(this.#emailInput, email);
    await this.page.fill(this.#password, password);
    await this.page.click(this.#loginButton);
  }
}