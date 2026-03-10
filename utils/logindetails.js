import { loginData } from "../test-data/test-data/loginData";

export async function login(page) {

  await page.goto(loginData.url);

  await page.locator('input[data-qa="login-email"]').fill(loginData.email);

  await page.locator('input[data-qa="login-password"]').fill(loginData.password);

  await page.locator('button[data-qa="login-button"]').click();

}