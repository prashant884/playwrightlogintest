import{test, expect} from '@playwright/test';
import{login} from '../utils/logindetails';
import {loginData} from"../test-data/test-data/loginData";
test('contactus', async ({ page })=>{
 
await login(page);
//await expect(page.getByText('Logged in as')).toBeVisible();
await page.getByRole('link', { name: 'Contact us' }).click();
await page.locator('input[data-qa="email"]').fill(loginData.email);
await page.locator('input[data-qa="name"]').fill(loginData.Name);
await page.locator('textarea[data-qa="message"]').fill("This is a test message.");
await page.locator('input[data-qa="submit-button"]').click();
//await expect(page.locator('div.status.alert.alert-success')).toHaveText("Success! Your details have been submitted successfully."); 
await page.screenshot({ path: 'contactus.png', fullPage: true });



})