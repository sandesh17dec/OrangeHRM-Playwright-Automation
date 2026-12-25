const { test, expect } = require('@playwright/test');

test('Practice count locator on OrangeHRM', async ({ page }) => {

    // Step 1: Open OrangeHRM
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded' }
    );

    // Step 2: Locate username and password fields specifically
    const inputFields = page.locator(
        'input[name="username"], input[name="password"]'
    );

    // Step 3: Verify that both fields are visible
    await expect(inputFields).toHaveCount(2);

    // Step 4: Count matching elements
    const totalInputs = await inputFields.count();

    // Step 5: Display the count
    console.log('Total username and password fields:', totalInputs);

    console.log('Count locator practice completed successfully!');

});