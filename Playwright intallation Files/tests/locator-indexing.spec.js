const { test, expect } = require('@playwright/test');

test('Practice first, last and nth locators on OrangeHRM', async ({ page }) => {

    // Step 1: Open OrangeHRM
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded' }
    );

    // Step 2: Locate username and password fields
    const inputFields = page.locator(
        'input[name="username"], input[name="password"]'
    );

    // Step 3: Select the first input field
    const firstInput = inputFields.first();

    // Step 4: Select the last input field
    const lastInput = inputFields.last();

    // Step 5: Select using nth()
    const secondInput = inputFields.nth(1);

    // Step 6: Verify the selected elements
    await expect(firstInput).toHaveAttribute('name', 'username');

    await expect(lastInput).toHaveAttribute('name', 'password');

    await expect(secondInput).toHaveAttribute('name', 'password');

    console.log('first(), last() and nth() practice completed!');

});