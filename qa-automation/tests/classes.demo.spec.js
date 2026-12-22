import { test, expect} from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage';
import { DEFAULT_USER } from '../data/test-user';

    test('Classes demo', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(DEFAULT_USER.email, DEFAULT_USER.password);
    await expect(page.getByRole('article').first()).toBeVisible();
})
