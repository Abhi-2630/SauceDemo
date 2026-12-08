// spec: specs/cart-module-test-plan.md
// seed: tests/login/login.spec.js
import { test, expect } from '../../fixtures/testFixture.js';
import { addProductsToCart, signIn } from '../../utils/commonUtils.js';

test.describe('Cart page and item validation', () => {
  let cartPage;

  test.beforeEach(async ({ loginPage, inventoryPage, cartPage: cartPageObject, users, products }) => {
    cartPage = cartPageObject;
    // 1. Sign in, add Onesie and Backpack, then open the cart.
    await signIn(loginPage, users.valid);
    await expect(inventoryPage.productCards).toHaveCount(6);
    await addProductsToCart(inventoryPage, products.cartSamples.reload);
    await cartPage.open();
  });

  test('preserves cart contents after reloading the cart page', async ({ page, products }) => {
    const expectedProducts = products.cartSamples.reload.map((productId) =>
      products.catalog.find((product) => product.id === productId),
    );

    // 2. Verify both products and the cart badge before reloading.
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.cartProductNames).toHaveText(expectedProducts.map((product) => product.name));
    await expect(cartPage.cartProductPrices).toHaveText(
      expectedProducts.map((product) => `$${product.price.toFixed(2)}`),
    );
    await expect(cartPage.cartQuantities).toHaveText(['1', '1']);
    await expect(cartPage.cartBadge).toHaveText('2');

    // 3. Reload the cart page.
    await page.reload();

    // 4. Verify all cart contents and actions persist without duplication.
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.cartProductNames).toHaveText(expectedProducts.map((product) => product.name));
    await expect(cartPage.cartProductPrices).toHaveText(
      expectedProducts.map((product) => `$${product.price.toFixed(2)}`),
    );
    await expect(cartPage.cartQuantities).toHaveText(['1', '1']);
    await expect(cartPage.cartBadge).toHaveText('2');
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });
});
