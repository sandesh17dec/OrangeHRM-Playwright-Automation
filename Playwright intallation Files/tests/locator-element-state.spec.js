const { test, expect } = require('@playwright/test');

test('Practice isVisible and isEnabled on OrangeHRM', async ({ page }) => {

    // Step 1: Open OrangeHRM
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded' }
    );

    // Step 2: Locate elements
    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');
    const loginButton = page.getByRole('button', { name: 'Login' });

    // Step 3: Wait for elements to become visible
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();

    // Step 4: Check current visibility
    console.log('Username visible:', await username.isVisible());
    console.log('Password visible:', await password.isVisible());
    console.log('Login button visible:', await loginButton.isVisible());

    // Step 5: Check enabled state
    console.log('Login button enabled:', await loginButton.isEnabled());

    // Step 6: Verify enabled state
    await expect(loginButton).toBeEnabled();

    console.log('Element state practice completed successfully!');

});