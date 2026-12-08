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

  test('sorts products by name from Z to A', async () => {
    // 3. Select Name (Z to A) from the product sort dropdown.
    await inventoryPage.sortSelect.selectOption('za');

    // 4. Verify the selected sort option and descending alphabetical order.
    await expect(inventoryPage.sortSelect).toHaveValue('za');
    await expect(inventoryPage.productNames).toHaveText([
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ]);
    await expect(inventoryPage.productCards).toHaveCount(6);
  });
});
