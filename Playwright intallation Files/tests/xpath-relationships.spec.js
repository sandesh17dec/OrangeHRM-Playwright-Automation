const { test, expect } = require('@playwright/test');

test('Practice XPath relationships on OrangeHRM', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Locate username through its parent
    const usernameParent = page.locator('//input[@name="username"]/..');

    // Locate password through its parent
    const passwordParent = page.locator('//input[@name="password"]/..');

    // Verify parent elements are visible
    await expect(usernameParent).toBeVisible();
    await expect(passwordParent).toBeVisible();

});