// spec: specs/cart-module-test-plan.md
// seed: tests/login.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { InventoryPage } from './pages/InventoryPage.js';
import { CartPage } from './pages/CartPage.js';

test.describe('Cart page and item validation', () => {
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    // 1. Sign in, add Onesie and Backpack, then open the cart.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.productCards).toHaveCount(6);
    await inventoryPage.addProduct('sauce-labs-onesie');
    await inventoryPage.addProduct('sauce-labs-backpack');
    await cartPage.open();
  });

  test('preserves cart contents after reloading the cart page', async ({ page }) => {
    // 2. Verify both products and the cart badge before reloading.
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.cartProductNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Backpack',
    ]);
    await expect(cartPage.cartProductPrices).toHaveText(['$7.99', '$29.99']);
    await expect(cartPage.cartQuantities).toHaveText(['1', '1']);
    await expect(cartPage.cartBadge).toHaveText('2');

    // 3. Reload the cart page.
    await page.reload();

    // 4. Verify all cart contents and actions persist without duplication.
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.cartProductNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Backpack',
    ]);
    await expect(cartPage.cartProductPrices).toHaveText(['$7.99', '$29.99']);
    await expect(cartPage.cartQuantities).toHaveText(['1', '1']);
    await expect(cartPage.cartBadge).toHaveText('2');
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });
});
