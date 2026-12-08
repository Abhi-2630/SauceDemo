// spec: specs/product-module-test-plan.md
// seed: tests/login.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { InventoryPage } from './pages/InventoryPage.js';

test.describe('Add to cart, remove from cart, and badge count', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    // 1. Sign in and verify an empty product catalog cart.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('preserves selected products and badge count after sorting', async () => {
    // 2. Add Onesie and Bike Light to the cart.
    await inventoryPage.addProduct('sauce-labs-onesie');
    await inventoryPage.addProduct('sauce-labs-bike-light');

    // 3. Verify both products are selected and the badge matches.
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await expect(inventoryPage.getRemoveButton('sauce-labs-onesie')).toBeVisible();
    await expect(inventoryPage.getRemoveButton('sauce-labs-bike-light')).toBeVisible();

    // 4. Sort products by price from low to high.
    await inventoryPage.sortSelect.selectOption('lohi');

    // 5. Verify sorting did not change the catalog or cart state.
    await expect(inventoryPage.sortSelect).toHaveValue('lohi');
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.productNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await expect(inventoryPage.getRemoveButton('sauce-labs-onesie')).toBeVisible();
    await expect(inventoryPage.getRemoveButton('sauce-labs-bike-light')).toBeVisible();
  });
});
