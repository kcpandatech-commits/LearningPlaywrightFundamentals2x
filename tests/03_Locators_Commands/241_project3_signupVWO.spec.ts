import { test, expect } from '@playwright/test';

test('To verify signup page has error with incorrect email', async ({ page }) => {
    await page.goto('https://vwo.com/free-trial/');
    expect(page).toHaveTitle("Get Started with Free Trial | VWO");

    let emailInput = page.locator('#page-v1-step1-email');
    await emailInput.fill('testusermail');

    let agreeCheckbox = page.locator('#page-free-trial-step1-cu-gdpr-consent-checkbox');
    await agreeCheckbox.check();

    await page.locator("//button[@data-qa='page-su-submit']").first().click();

    let error_message = await page.locator("//div[normalize-space()='The email address you entered is incorrect.']").textContent();
    console.log("Error message is: " + error_message);
    await expect(error_message).toBe("The email address you entered is incorrect.");



  
});