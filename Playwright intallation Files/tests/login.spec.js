const { test, expect } = require('@playwright/test');

test('Verify successful login to OrangeHRM', async ({ page }) => {

    // Step 1: Open OrangeHRM
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Step 2: Enter username
    await page.locator('input[name="username"]').fill('Admin');

    // Step 3: Enter password
    await page.locator('input[name="password"]').fill('admin123');

    // Step 4: Click login button
    await page.locator('button[type="submit"]').click();

    // Step 5: Verify successful login
    await expect(page).toHaveURL(/dashboard/);

    console.log('Login Successful!');

});