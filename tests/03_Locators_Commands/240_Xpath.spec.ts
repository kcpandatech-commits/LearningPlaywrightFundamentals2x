/**
 * Locator cheat sheet: XPath, CSS, and Playwright locators.
 *
 * Sample DOM used by the examples below:
 *
 * <form id="login-form">
 *   <label for="email">Email</label>
 *   <input id="email" name="email" type="email" placeholder="Enter email" />
 *   <input id="password" name="password" type="password" />
 *   <button type="submit" class="btn primary">Sign in</button>
 *   <a href="/forgot-password">Forgot password?</a>
 *   <p class="message error">Invalid credentials</p>
 * </form>
 */

// -----------------------------------------------------------------------------
// XPath
// Syntax: page.locator('xpath=YOUR_XPATH')  OR  page.locator('//YOUR_XPATH')
// -----------------------------------------------------------------------------

// Exact attribute:          page.locator("//input[@id='email']")
// Multiple attributes:      page.locator("//input[@type='email' and @name='email']")
// Text:                     page.locator("//button[text()='Sign in']")
// Partial text:             page.locator("//a[contains(text(), 'Forgot')]")
// Contains attribute:       page.locator("//input[contains(@placeholder, 'email')]")
// Starts-with attribute:    page.locator("//input[starts-with(@id, 'pass')]")
// Parent to child:          page.locator("//form[@id='login-form']//button")
// Following sibling:        page.locator("//label[text()='Email']/following-sibling::input")
// Index (avoid if possible):page.locator("(//input)[2]")

// -----------------------------------------------------------------------------
// CSS selectors
// Syntax: page.locator('YOUR_CSS_SELECTOR')
// -----------------------------------------------------------------------------

// ID:                       page.locator('#email')
// Class:                    page.locator('.message.error')
// Tag + attribute:          page.locator('input[type="email"]')
// Multiple attributes:      page.locator('input[name="email"][type="email"]')
// Descendant:               page.locator('#login-form button')
// Direct child:             page.locator('#login-form > button')
// Attribute contains text:  page.locator('input[placeholder*="email"]')
// Attribute starts with:    page.locator('input[id^="pass"]')
// First matching element:   page.locator('input').first()
// Second matching element:  page.locator('input').nth(1)

// -----------------------------------------------------------------------------
// Recommended Playwright locators
// Syntax: page.getByRole(), page.getByLabel(), page.getByText(), etc.
// -----------------------------------------------------------------------------

// Accessible role + name:   page.getByRole('button', { name: 'Sign in' })
// Form label:               page.getByLabel('Email')
// Placeholder:              page.getByPlaceholder('Enter email')
// Visible text:             page.getByText('Invalid credentials')
// Link:                     page.getByRole('link', { name: 'Forgot password?' })
// Test id (DOM: data-testid="login-button"):
//                           page.getByTestId('login-button')
// Filter a group:           page.getByRole('form').getByRole('button', { name: 'Sign in' })

// Example actions:
// await page.getByLabel('Email').fill('user@example.com');
// await page.locator('#password').fill('secret');
// await page.getByRole('button', { name: 'Sign in' }).click();

export {};
