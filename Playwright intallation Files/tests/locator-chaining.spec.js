const { test, expect } = require('@playwright/test');

test('Practice locator chaining on OrangeHRM', async ({ page }) => {

    // Step 1: Open OrangeHRM
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded' }
    );

    // Step 2: Locate the login form container
    const loginForm = page.locator('.orangehrm-login-form');

    // Step 3: Locate username inside the login form
    const username = loginForm.getByPlaceholder('Username');

    // Step 4: Locate password inside the login form
    const password = loginForm.getByPlaceholder('Password');

    // Step 5: Verify elements are visible
    await expect(loginForm).toBeVisible();
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    console.log('Locator chaining practice completed successfully!');

});
