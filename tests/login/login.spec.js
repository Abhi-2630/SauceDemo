import { test, expect } from '../../fixtures/testFixture.js';

test.describe('Login functionality', () => {
  let loginPage;

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid login with standard_user', async ({ page, loginPage, users }) => {
    await loginPage.login(users.valid.username, users.valid.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('invalid username is rejected', async ({ loginPage, users }) => {
    await loginPage.login(users.invalidUsername.username, users.invalidUsername.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  test('invalid password is rejected', async ({ loginPage, users }) => {
    await loginPage.login(users.invalidPassword.username, users.invalidPassword.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  test('valid username with blank password is rejected', async ({ loginPage, users }) => {
    // Enter standard_user and leave the password field empty.
    await loginPage.login(users.valid.username, '');

    // Verify the visible required-password error.
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');
  });

  test('empty username and password are rejected', async ({ loginPage, users }) => {
    await loginPage.login(users.emptyCredentials.username, users.emptyCredentials.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
  });

  test('locked out user is rejected', async ({ loginPage, users }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
  });
});
