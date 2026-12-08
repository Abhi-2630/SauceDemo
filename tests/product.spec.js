// spec: specs/product-module-test-plan.md
// seed: tests/login.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { InventoryPage } from './pages/InventoryPage.js';

async function signInToInventory(page) {
  const loginPage = new LoginPage(page);

  // Open the login page and authenticate with the standard demo account.
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  return new InventoryPage(page);
}

test.describe('Product listing and product data', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = await signInToInventory(page);
  });

  test('displays all products in the default alphabetical order', async () => {
    // Verify the catalog contains six products and each has an Add to cart control.
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.productNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);
    await expect(inventoryPage.addToCartButtons).toHaveCount(6);
  });

  test('validates every product name and price', async () => {
    // Compare the displayed names and prices against the expected catalog data.
    await expect(inventoryPage.productNames).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);
    await expect(inventoryPage.productPrices).toHaveText([
      '$29.99',
      '$9.99',
      '$15.99',
      '$49.99',
      '$7.99',
      '$15.99',
    ]);
  });
});

test.describe('Product sorting', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = await signInToInventory(page);
  });

  test('sorts products by price from low to high', async () => {
    // Select Price (low to high) and verify the displayed order and values.
    await inventoryPage.sortByPriceLowToHigh();

    await expect(inventoryPage.sortSelect).toHaveValue('lohi');
    await expect(inventoryPage.productNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
    await expect(inventoryPage.productPrices).toHaveText([
      '$7.99',
      '$9.99',
      '$15.99',
      '$15.99',
      '$29.99',
      '$49.99',
    ]);
  });
});

test.describe('Add to cart, remove from cart, and badge count', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = await signInToInventory(page);
  });

  test('adds a product to the cart', async () => {
    // Add Sauce Labs Onesie and verify its selected state and badge count.
    await inventoryPage.addProduct('sauce-labs-onesie');

    await expect(inventoryPage.getRemoveButton('sauce-labs-onesie')).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('removes a product from the cart without affecting other items', async () => {
    // Add Onesie and Bike Light so one item can be removed while one remains.
    await inventoryPage.addProduct('sauce-labs-onesie');
    await inventoryPage.addProduct('sauce-labs-bike-light');

    // Remove Onesie and verify the remaining product and badge count.
    await inventoryPage.removeProduct('sauce-labs-onesie');

    await expect(inventoryPage.getAddToCartButton('sauce-labs-onesie')).toBeVisible();
    await expect(inventoryPage.getRemoveButton('sauce-labs-bike-light')).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('tracks cart badge count as products are added and removed', async () => {
    // Verify the cart starts empty, then add three distinct products.
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    await inventoryPage.addProduct('sauce-labs-onesie');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.addProduct('sauce-labs-bike-light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.addProduct('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('3');

    // Remove each product and verify the count decrements to the empty state.
    await inventoryPage.removeProduct('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeProduct('sauce-labs-onesie');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeProduct('sauce-labs-bike-light');
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });
});
