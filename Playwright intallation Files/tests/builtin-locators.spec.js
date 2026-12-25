const { test, expect } = require('@playwright/test');

test('Practice all Playwright built-in locators on OrangeHRM', async ({ page }) => {

    // Step 1: Open OrangeHRM login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded' }
    );

    // Step 2: getByPlaceholder() - Locate username and password
    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');

    // Step 3: getByRole() - Locate login button
    const loginButton = page.getByRole('button', { name: 'Login' });

    // Step 4: Verify visibility of elements
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // Step 5: getByRole() - Locate Login heading
    const loginHeading = page.getByRole('heading', { name: 'Login' });

    await expect(loginHeading).toBeVisible();

    // Step 6: getByText() - Verify Forgot your password text
    await expect(
        page.getByText('Forgot your password?', { exact: true })
    ).toBeVisible();

    console.log('All applicable built-in locators verified successfully!');

});