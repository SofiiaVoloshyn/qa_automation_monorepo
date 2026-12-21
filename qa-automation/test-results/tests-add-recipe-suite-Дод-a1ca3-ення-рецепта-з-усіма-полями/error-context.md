# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/add-recipe-suite.spec.ts >> Додавання рецепта >> успішне створення рецепта з усіма полями
- Location: tests/add-recipe-suite.spec.ts:40:3

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import type { Page, Locator } from '@playwright/test';
  2  | 
  3  | export class LoginPage {
  4  |   readonly page: Page;
  5  |   readonly errorMessage: Locator;
  6  |   readonly #emailInput: Locator;
  7  |   readonly #passwordInput: Locator;
  8  |   readonly #loginButton: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     this.page = page;
  12 |     this.#emailInput = page.locator('#email');
  13 |     this.#passwordInput = page.locator('#password');
  14 |     this.#loginButton = page.locator('button[type="submit"]');
  15 |     this.errorMessage = page.getByRole('alert');
  16 |   }
  17 | 
  18 |   async open(): Promise<void> {
> 19 |     await this.page.goto('/auth/login');
     |                     ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  20 |   }
  21 | 
  22 |   async login(email: string, password: string): Promise<void> {
  23 |     await this.#emailInput.fill(email);
  24 |     await this.#passwordInput.fill(password);
  25 |     await this.#loginButton.click();
  26 |   }
  27 | }
```