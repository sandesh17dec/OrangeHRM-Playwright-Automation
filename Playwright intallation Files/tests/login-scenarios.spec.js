const { test, expect } = require('@playwright/test');

test('Scenario 1: Login with valid credentials', async ({ page }) => {

    // Step 1: Open OrangeHRM login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Step 2: Enter valid username
    await page.getByPlaceholder('Username').fill('Admin');

    // Step 3: Enter valid password
    await page.getByPlaceholder('Password').fill('admin123');

    // Step 4: Click Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Verify successful login
    await expect(page).toHaveURL(/dashboard/);

    console.log('Valid login scenario passed!');
});

// Scenario 2: Login with invalid username
test('Login with invalid username', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Enter invalid username
    await page.getByPlaceholder('Username').fill('WrongUser');

    // Enter correct password
    await page.getByPlaceholder('Password').fill('admin123');

    // Click Login
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify error message
    await expect(page.getByText('Invalid credentials')).toBeVisible();

    console.log('Invalid username scenario passed!');
});

// Scenario 3: Login with invalid password
test('Login with invalid password', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Enter correct username
    await page.getByPlaceholder('Username').fill('Admin');

    // Enter invalid password
    await page.getByPlaceholder('Password').fill('WrongPassword');

    // Click Login
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify error message
    await expect(page.getByText('Invalid credentials')).toBeVisible();

    console.log('Invalid password scenario passed!');
});

// Scenario 4: Submit login form with both fields empty
test('Submit login form with both fields empty', async ({ page }) => {

    // Open OrangeHRM login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Click Login without entering credentials
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify required validation messages
    const requiredMessages = page.getByText('Required', { exact: true });

    await expect(requiredMessages).toHaveCount(2);

    console.log('Empty login fields scenario passed!');
});


// Scenario 5: Submit login form with username only
test('Submit login form with username only', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Enter username only
    await page.getByPlaceholder('Username').fill('Admin');

    // Click Login without entering password
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify password required message
    await expect(page.getByText('Required', { exact: true })).toBeVisible();

    console.log('Username only scenario passed!');
});

// Scenario 6: Submit login form with password only
test('Submit login form with password only', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Enter password only
    await page.getByPlaceholder('Password').fill('admin123');

    // Click Login without entering username
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify username required message
    await expect(page.getByText('Required', { exact: true })).toBeVisible();

    console.log('Password only scenario passed!');
});


// Scenario 7: Verify exact login error message
test('Verify exact login error message', async ({ page }) => {

    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'commit', timeout: 60000 }
    );

    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');

    // Confirm the login page has loaded
    await expect(username).toBeVisible({ timeout: 15000 });

    console.log('Login page loaded successfully');

    await username.fill('WrongUser');
    await password.fill('WrongPassword');

    await page.getByRole('button', { name: 'Login' }).click();

    // Verify the exact error message
    await expect(
        page.getByText('Invalid credentials', { exact: true })
    ).toBeVisible({ timeout: 10000 });

    console.log('Exact error message verified successfully!');
});


// Scenario 8: Verify successful logout
test('Verify successful logout from OrangeHRM', async ({ page }) => {

    // Allow enough time for this complete test
    test.setTimeout(90000);

    // 1. Open OrangeHRM login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'domcontentloaded', timeout: 60000 }
    );

    // 2. Verify login form is loaded
    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');

    await expect(username).toBeVisible({ timeout: 30000 });
    await expect(password).toBeVisible({ timeout: 10000 });

    // 3. Login with valid credentials
    await username.fill('Admin');
    await password.fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    // 4. Verify dashboard
    await expect(page).toHaveURL(/dashboard/, { timeout: 30000 });

    // 5. Open user dropdown
    const userDropdown = page.locator('.oxd-userdropdown-tab');
    await expect(userDropdown).toBeVisible({ timeout: 15000 });
    await userDropdown.click();

    // 6. Click Logout
    const logoutButton = page.getByText('Logout', { exact: true });
    await expect(logoutButton).toBeVisible({ timeout: 10000 });
    await logoutButton.click();

    // 7. Verify successful logout
    await expect(page).toHaveURL(/auth\/login/, { timeout: 20000 });
    await expect(username).toBeVisible({ timeout: 15000 });

    console.log('Scenario 8: Successful logout verified!');
});