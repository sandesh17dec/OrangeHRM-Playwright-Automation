
const { test, expect } = require('@playwright/test');

test('Practice strict mode and locator uniqueness', async ({ page }) => {

    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // Locate all elements containing the exact text Login
    const loginElements = page.getByText('Login', { exact: true });

    // Count matching elements
    const totalElements = await loginElements.count();

    console.log('Total elements matching Login:', totalElements);
    //await loginElements.click();//here it cannot decide which to select among two login

    // Locate the Login heading uniquely
    const loginHeading = page.getByRole('heading', { name: 'Login' });

    // Locate the Login button uniquely
    const loginButton = page.getByRole('button', { name: 'Login' });

    await expect(loginHeading).toBeVisible();
    await expect(loginButton).toBeVisible();

    console.log('Strict mode practice completed successfully!');
});


