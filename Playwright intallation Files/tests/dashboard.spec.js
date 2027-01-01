//verify dashboard and pim
const { test, expect } = require('@playwright/test');

test('Verify OrangeHRM dashboard and navigation menus', async ({ page }) => {

    // Step 1: Open OrangeHRM login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded', timeout: 60000 }
    );

    // Step 2: Verify login form
    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');

    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    // Step 3: Login with valid credentials
    await username.fill('Admin');
    await password.fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    // Step 4: Verify successful navigation to dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Step 5: Verify user profile dropdown
    const userDropdown = page.locator('.oxd-userdropdown-tab');

    await expect(userDropdown).toBeVisible();

    // Step 6: Verify navigation menu items
    await expect(
        page.getByRole('link', { name: 'PIM' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Leave' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Time' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Recruitment' })
    ).toBeVisible();

    // Step 7: Display success message
    console.log('Dashboard loaded successfully!');
    console.log('User dropdown verified!');
    console.log('Navigation menus verified successfully!');

});

// Test Case 2: Verify Navigation to Leave Module

test('TC_NAV_002 - Verify Navigation to Leave Module', async ({ page }) => {

    // Step 1: Open OrangeHRM login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded', timeout: 60000 }
    );

    // Step 2: Login
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 3: Verify dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Step 4: Locate Leave menu
    const leaveMenu = page.getByRole('link', { name: 'Leave' });

    // Step 5: Verify menu visibility
    await expect(leaveMenu).toBeVisible();

    // Step 6: Click Leave menu
    await leaveMenu.click();

    // Step 7: Verify Leave module URL
    await expect(page).toHaveURL(/leave\/viewLeaveList/);

    console.log('TC_NAV_002: Leave module navigation verified successfully!');
    console.log('Current URL:', page.url());

});

// Test Case 3: Verify Navigation to Time Module

test('TC_NAV_003 - Verify Navigation to Time Module', async ({ page }) => {

    // Step 1: Open OrangeHRM login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded', timeout: 60000 }
    );

    // Step 2: Login
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 3: Verify dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Step 4: Locate Time menu
    const timeMenu = page.getByRole('link', { name: 'Time' });

    // Step 5: Verify menu visibility
    await expect(timeMenu).toBeVisible();

    // Step 6: Click Time menu
    await timeMenu.click();

    // Step 7: Verify Time module URL
    await expect(page).toHaveURL(/time\/viewEmployeeTimesheet/);

    console.log('TC_NAV_003: Time module navigation verified successfully!');
    console.log('Current URL:', page.url());

});

// Test Case 4: Verify Navigation to Recruitment Module

test('TC_NAV_004 - Verify Navigation to Recruitment Module', async ({ page }) => {

    // Increase test timeout to 60 seconds
    test.setTimeout(60000);

    // Step 1: Open OrangeHRM login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded', timeout: 60000 }
    );

    // Step 2: Login
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 3: Verify dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Step 4: Locate Recruitment menu
    const recruitmentMenu = page.getByRole('link', { name: 'Recruitment' });

    // Step 5: Verify menu visibility
    await expect(recruitmentMenu).toBeVisible();

    // Step 6: Click Recruitment menu
    await recruitmentMenu.click();

    // Step 7: Verify Recruitment module URL
    await expect(page).toHaveURL(/recruitment\/viewCandidates/);

    console.log('TC_NAV_004: Recruitment navigation verified successfully!');
    console.log('Current URL:', page.url());

});