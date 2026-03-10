import {test, expect} from '@playwright/test';
import {loginData} from "../test-data/test-data/loginData";
async function loginPage(page) {
    await page.goto(loginData.url);
}
test('Login test', async ({ page }) => {
await loginPage(page);
await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
await page.locator('input[data-qa="login-email"]').fill(loginData.email);
await page.locator('input[data-qa="login-password"]').fill(loginData.password);
await page.locator('button[data-qa="login-button"]').click();
await page.screenshot({ path: 'screenshot.png' });
if (await page.getByText('Your email or password is incorrect!').isVisible()) {
await page.screenshot({ path: 'screenshot.png' });
}
})