const { test, expect } = require('@playwright/test');

test('Practice auto-waiting in Playwright', async ({ page }) => {

    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');
    const loginButton = page.getByRole('button', { name: 'Login' });

    // Playwright automatically waits before filling
    await username.fill('Admin');
    await password.fill('admin123');

    // Playwright automatically waits before clicking
    await loginButton.click();

    // Playwright automatically waits for the dashboard URL
    await expect(page).toHaveURL(/dashboard/);

    console.log('Auto-waiting practice completed successfully!');
});
