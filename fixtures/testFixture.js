import { test as base, expect } from '@playwright/test';
import { CartPage } from '../tests/pages/CartPage.js';
import { CheckoutPage } from '../tests/pages/CheckoutPage.js';
import { InventoryPage } from '../tests/pages/InventoryPage.js';
import { LoginPage } from '../tests/pages/LoginPage.js';
import { readTestData } from '../utils/testDataReader.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  users: async ({}, use) => {
    await use(readTestData('users.json'));
  },
  products: async ({}, use) => {
    await use(readTestData('products.json'));
  },
});

export { expect };
