//https://app.vwo.com/#/login
import { test, expect } from '@playwright/test';

test('TC#1 - verify VWO Login not working and gives you an error with lazy strict and auto', async ({ page }) => {
  await page.goto('https://app.vwo.com/#/login');
  await expect(page).toHaveTitle("Login - Wingify");

  let username_field = page.locator('#login-username');
  let password_field = page.locator('#login-password');
  let login_button = page.locator('#js-login-btn');

  let errorPannel = page.locator('#js-notification-box-msg');

  await username_field.fill('testuser');
  await password_field.fill('testpassword');
  await login_button.click();
  await expect(errorPannel).toBeVisible();
  await expect(errorPannel).toHaveText('Your email, password, IP address or location did not match');
  
});