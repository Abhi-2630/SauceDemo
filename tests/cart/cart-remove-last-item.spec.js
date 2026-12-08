// spec: specs/cart-module-test-plan.md
// seed: tests/login/login.spec.js
import { test, expect } from '../../fixtures/testFixture.js';
import { addProductsToCart, signIn } from '../../utils/commonUtils.js';

test.describe('Cart actions and navigation', () => {
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ loginPage, inventoryPage: pageObject, cartPage: cartPageObject, users }) => {
    inventoryPage = pageObject;
    cartPage = cartPageObject;
    // 1. Sign in with the standard demo account and verify an empty catalog cart.
    await signIn(loginPage, users.valid);
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('removing the final item returns the cart to its empty state', async ({ page, products }) => {
    // 2. Add one Backpack and open the cart.
    const backpackId = products.cartSamples.single[0];
    const backpack = products.catalog.find((product) => product.id === backpackId);
    await addProductsToCart(inventoryPage, products.cartSamples.single);
    await cartPage.open();

    // 3. Verify the Backpack row and badge before removal.
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartProductNames).toHaveText([backpack.name]);
    await expect(cartPage.cartProductPrices).toHaveText([`$${backpack.price.toFixed(2)}`]);
    await expect(cartPage.cartQuantities).toHaveText(['1']);
    await expect(cartPage.cartBadge).toHaveText('1');

    // 4. Remove the Backpack from the cart.
    await cartPage.removeProduct(backpackId);

    // 5. Verify the cart is empty with no stale row or badge.
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
  });
});
