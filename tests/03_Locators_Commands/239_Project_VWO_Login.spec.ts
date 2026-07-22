//https://app.vwo.com/#/login
import { test, expect } from '@playwright/test';

test('TC#1 - verify VWO Login not working and gives you an error with lazy strict and auto', async ({ page }) => {
  await page.goto('https://app.vwo.com/#/login');
});