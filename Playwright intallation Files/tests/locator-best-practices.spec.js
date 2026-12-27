const { test, expect } = require('@playwright/test');

test('Practice Playwright locator best practices', async ({ page }) => {

    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // 1. Prefer user-facing locators
    const loginButton = page.getByRole('button', { name: 'Login' });

    // 2. Use meaningful placeholders
    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');

    // 3. Verify elements using web-first assertions
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 4. Use unique locators
    await expect(loginButton).toHaveCount(1);

    // 5. Perform actions using reliable locators
    await username.fill('Admin');
    await password.fill('admin123');
    await loginButton.click();

    // 6. Verify the expected result
    await expect(page).toHaveURL(/dashboard/);

    console.log('Locator best practices completed successfully!');
});
