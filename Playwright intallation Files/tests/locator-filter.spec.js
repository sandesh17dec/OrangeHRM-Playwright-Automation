const { test, expect } = require('@playwright/test');

test('Practice filter locator on OrangeHRM', async ({ page }) => {

    // Step 1: Open OrangeHRM
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded' }
    );

    // Step 2: Locate paragraphs containing Forgot your password
    const forgotPassword = page.locator('p').filter({
        hasText: 'Forgot your password?'
    });

    // Step 3: Verify the filtered element is visible
    await expect(forgotPassword).toBeVisible();

    console.log('Filter locator practice completed successfully!');

});