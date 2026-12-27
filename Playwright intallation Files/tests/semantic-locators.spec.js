
const { test, expect } = require('@playwright/test');

test('Practice getByLabel and getByTestId locators', async ({ page }) => {

    await page.setContent(`
        <html>
            <body>
                <label for="username">Username</label>
                <input id="username" type="text">

                <label for="password">Password</label>
                <input id="password" type="password">

                <button data-testid="login-button">Login</button>
            </body>
        </html>
    `);

    // Practice getByLabel()
    const username = page.getByLabel('Username');
    const password = page.getByLabel('Password');

    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    await username.fill('Admin');
    await password.fill('admin123');

    // Practice getByTestId()
    const loginButton = page.getByTestId('login-button');

    await expect(loginButton).toBeVisible();

    console.log('getByLabel and getByTestId practice completed!');
});
