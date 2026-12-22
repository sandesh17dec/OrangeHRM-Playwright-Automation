const { test, expect } = require('@playwright/test');

test('Practice all Playwright built-in locators on OrangeHRM', async ({ page }) => {

    // Step 1: Open OrangeHRM
    await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    { waitUntil: 'domcontentloaded' }
);
    // Step 2: getByPlaceholder() - Locate username and password
    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');

    // Step 3: getByRole() - Locate login button
    const loginButton = page.getByRole('button', { name: 'Login' });

    // Step 4: Verify visibility
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // Step 5: getByText() - Verify login page text
    await expect(page.getByText('Login', { exact: true })).toBeVisible();

    // Step 6: getByLabel() - Demonstration
    // We will use this after inspecting whether the form has associated labels.

    console.log('All applicable locators verified successfully!');

});