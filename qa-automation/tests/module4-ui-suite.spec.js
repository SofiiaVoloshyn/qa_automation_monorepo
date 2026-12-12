// import { test, expect } from '@playwright/test';

// test.describe('Вхід у Tasteorama', () => {
//   test.beforeEach(async ({ page }) => {
//     await page.goto('http://localhost:5173/auth/login'); // хочу чітко розуміти що це за посилання тому свідомо повністю додала
//   });

//   // Перевіряємо частину тексту, бо сповіщення може містити додаткові деталі.
//   await expect(errorToast).toContainText('UnauthorizedError');
//   await expect(page).toHaveURL('http://localhost:5173/auth/login');
//   });
// });
// test.describe('Список рецептів', () => {
//   test.beforeEach(async ({ page }) => {
//     await page.setViewportSize({ width: 1440, height: 900 });
//     await page.goto('http://localhost:5173/');
//   });

//   test('перша картка списку рецептів видима', async ({ page }) => {
//     const recipeCards = page.locator('article');

//     await expect(recipeCards).not.toHaveCount(0);

//     // Позиція законна, бо вимога стосується саме першої картки.
//     await expect(recipeCards.first()).toBeVisible();
//   });
//   test('вибір категорії активує кнопку скидання фільтрів', async ({ page }) => {
//     const categoryFilter = page
//   .getByTestId('Category dropdown filter')
//   .getByText('Category', { exact: true });
//     const resetFiltersButton = page.getByRole('button', {
//       name: 'Reset filters',
//       exact: true,
//     });

//     // // Фільтр категорій знаходжу за data-testid контейнера та видимим текстом Category, кнопку — за роллю й назвою Reset filters.
//     await expect(resetFiltersButton).toBeDisabled();

//     await categoryFilter.click();
//     await page.getByText('Beef', { exact: true }).click();

//     await expect(resetFiltersButton).toBeEnabled();
//   });
// });
