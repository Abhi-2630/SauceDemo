// spec: specs/product-module-test-plan.md
// seed: tests/login/login.spec.js
import { test, expect } from '../../fixtures/testFixture.js';
import { signIn } from '../../utils/commonUtils.js';

test.describe('Product sorting', () => {
  let inventoryPage;

  test.beforeEach(async ({ loginPage, inventoryPage: pageObject, users }) => {
    inventoryPage = pageObject;
    // 1. Open SauceDemo and sign in with the standard demo account.
    await signIn(loginPage, users.valid);

    // 2. Verify the product inventory is displayed.
    await expect(inventoryPage.productCards).toHaveCount(6);
  });

  test('sorts products by price from high to low', async () => {
    // 3. Select Price (high to low) from the product sort dropdown.
    await inventoryPage.sortSelect.selectOption('hilo');

    // 4. Verify the sort option is selected and all products remain listed.
    await expect(inventoryPage.sortSelect).toHaveValue('hilo');
    await expect(inventoryPage.productCards).toHaveCount(6);

    // 5. Verify the product names and prices are in descending price order.
    await expect(inventoryPage.productNames).toHaveText([
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Backpack',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Bike Light',
      'Sauce Labs Onesie',
    ]);
    await expect(inventoryPage.productPrices).toHaveText([
      '$49.99',
      '$29.99',
      '$15.99',
      '$15.99',
      '$9.99',
      '$7.99',
    ]);
  });
});
