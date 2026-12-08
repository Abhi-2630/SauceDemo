// spec: specs/cart-module-test-plan.md
// seed: tests/login.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { InventoryPage } from './pages/InventoryPage.js';
import { CartPage } from './pages/CartPage.js';

test.describe('Cart actions and navigation', () => {
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    // 1. Sign in with the standard demo account and verify an empty catalog cart.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('removing the final item returns the cart to its empty state', async ({ page }) => {
    // 2. Add one Backpack and open the cart.
    await inventoryPage.addProduct('sauce-labs-backpack');
    await cartPage.open();

    // 3. Verify the Backpack row and badge before removal.
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartProductNames).toHaveText(['Sauce Labs Backpack']);
    await expect(cartPage.cartProductPrices).toHaveText(['$29.99']);
    await expect(cartPage.cartQuantities).toHaveText(['1']);
    await expect(cartPage.cartBadge).toHaveText('1');

    // 4. Remove the Backpack from the cart.
    await cartPage.removeProduct('sauce-labs-backpack');

    // 5. Verify the cart is empty with no stale row or badge.
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
  });
});
