const { test, expect } = require('@playwright/test');

test('Practice XPath locators on OrangeHRM', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Locate username using XPath
    const username = page.locator('//input[@name="username"]');

    // Locate password using XPath
    const password = page.locator('//input[@name="password"]');

    // Locate login button using XPath
    const loginButton = page.locator('//button[@type="submit"]');

    // Verify all three elements are visible
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

});
