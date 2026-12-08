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

    // 1. Sign in with the standard demo account and verify an empty cart.
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('allows the same product to be added again after removal', async () => {
    const addButton = inventoryPage.getAddToCartButton('sauce-labs-bike-light');
    const removeButton = inventoryPage.getRemoveButton('sauce-labs-bike-light');

    // 2. Verify Bike Light is initially available to add.
    await expect(addButton).toBeVisible();

    // 3. Add Bike Light and verify the selected state and badge.
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await expect(removeButton).toBeVisible();
    await expect(addButton).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // 4. Remove Bike Light and verify its original state is restored.
    await inventoryPage.removeProduct('sauce-labs-bike-light');
    await expect(addButton).toBeVisible();
    await expect(removeButton).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    // 5. Add Bike Light again and verify the state and badge update again.
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await expect(removeButton).toBeVisible();
    await expect(addButton).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
