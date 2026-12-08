// spec: specs/cart-module-test-plan.md
// seed: tests/login/login.spec.js
import { test, expect } from '../../fixtures/testFixture.js';
import { addProductsToCart, signIn } from '../../utils/commonUtils.js';

async function signInAndCreatePages(loginPage, inventoryPage, cartPage, credentials) {
  // Sign in with the standard demo account before each cart scenario.
  await signIn(loginPage, credentials);
  await expect(inventoryPage.productCards).toHaveCount(6);

  return { inventoryPage, cartPage };
}

test.describe('Cart page and item validation', () => {
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ loginPage, inventoryPage: pageObject, cartPage: cartPageObject, users }) => {
    ({ inventoryPage, cartPage } = await signInAndCreatePages(
      loginPage,
      pageObject,
      cartPageObject,
      users.valid,
    ));
  });

  test('opens the cart page from the product catalog', async ({ page }) => {
    // Add Backpack and open the cart from inventory.
    await inventoryPage.addProduct('sauce-labs-backpack');
    await cartPage.open();

    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.cartTitle).toHaveText('Your Cart');
    await expect(cartPage.cartItems).toHaveCount(1);
  });

  test('verifies the cart page UI and available actions', async () => {
    // Add Onesie and open the cart to inspect its layout.
    await inventoryPage.addProduct('sauce-labs-onesie');
    await cartPage.open();

    await expect(cartPage.cartTitle).toHaveText('Your Cart');
    await expect(cartPage.cartQuantityLabel).toHaveText('QTY');
    await expect(cartPage.cartDescriptionLabel).toHaveText('Description');
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.removeButtons).toHaveCount(1);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });

  test('shows the product name, price, and quantity in the cart', async () => {
    // Add one Onesie and open the cart.
    await inventoryPage.addProduct('sauce-labs-onesie');
    await cartPage.open();

    // Verify the item details and cart badge.
    await expect(cartPage.cartProductNames).toHaveText(['Sauce Labs Onesie']);
    await expect(cartPage.cartProductPrices).toHaveText(['$7.99']);
    await expect(cartPage.cartQuantities).toHaveText(['1']);
    await expect(cartPage.cartBadge).toHaveText('1');
  });

  test('displays multiple products with the correct details and quantities', async ({ products }) => {
    // Add three distinct products and open the cart.
    await addProductsToCart(inventoryPage, products.cartSamples.multiple);
    await cartPage.open();

    const expectedProducts = products.cartSamples.multiple.map((productId) =>
      products.catalog.find((product) => product.id === productId),
    );

    // Verify each cart row, its price, quantity, and the total badge count.
    await expect(cartPage.cartItems).toHaveCount(3);
    await expect(cartPage.cartProductNames).toHaveText(expectedProducts.map((product) => product.name));
    await expect(cartPage.cartProductPrices).toHaveText(
      expectedProducts.map((product) => `$${product.price.toFixed(2)}`),
    );
    await expect(cartPage.cartQuantities).toHaveText(['1', '1', '1']);
    await expect(cartPage.cartBadge).toHaveText('3');
  });
});

test.describe('Cart actions and navigation', () => {
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ loginPage, inventoryPage: pageObject, cartPage: cartPageObject, users }) => {
    ({ inventoryPage, cartPage } = await signInAndCreatePages(
      loginPage,
      pageObject,
      cartPageObject,
      users.valid,
    ));
  });

  test('removes a product from the cart without affecting remaining items', async () => {
    // Add Onesie and Bike Light, then open the cart.
    await inventoryPage.addProduct('sauce-labs-onesie');
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await cartPage.open();

    // Remove Onesie and verify Bike Light remains.
    await cartPage.removeProduct('sauce-labs-onesie');

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartProductNames).toHaveText(['Sauce Labs Bike Light']);
    await expect(cartPage.cartProductPrices).toHaveText(['$9.99']);
    await expect(cartPage.cartQuantities).toHaveText(['1']);
    await expect(cartPage.cartBadge).toHaveText('1');
  });

  test('Continue Shopping returns to inventory and preserves cart contents', async ({ page }) => {
    // Add Backpack and open the cart.
    await inventoryPage.addProduct('sauce-labs-backpack');
    await cartPage.open();

    // Return to inventory and verify the cart selection is retained.
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.getRemoveButton('sauce-labs-backpack')).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('Checkout navigates to the checkout information form', async ({ page }) => {
    // Add Backpack and open the nonempty cart.
    await inventoryPage.addProduct('sauce-labs-backpack');
    await cartPage.open();

    // Select Checkout and verify the destination form.
    await cartPage.checkoutButton.click();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
  });

  test('validates an empty cart and its available actions', async () => {
    // Open the cart without adding any products.
    await cartPage.open();

    // Verify no stale rows or badge remain and cart actions are present.
    await expect(cartPage.cartTitle).toHaveText('Your Cart');
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });

  test('tracks badge count as products are added and removed', async () => {
    // Verify the initial empty badge state.
    await expect(cartPage.cartBadge).toHaveCount(0);

    // Add products and verify the count increments.
    await inventoryPage.addProduct('sauce-labs-onesie');
    await expect(cartPage.cartBadge).toHaveText('1');
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await expect(cartPage.cartBadge).toHaveText('2');
    await inventoryPage.addProduct('sauce-labs-backpack');
    await expect(cartPage.cartBadge).toHaveText('3');

    // Remove products and verify the count decrements to empty.
    await inventoryPage.removeProduct('sauce-labs-backpack');
    await expect(cartPage.cartBadge).toHaveText('2');
    await inventoryPage.removeProduct('sauce-labs-onesie');
    await expect(cartPage.cartBadge).toHaveText('1');
    await inventoryPage.removeProduct('sauce-labs-bike-light');
    await expect(cartPage.cartBadge).toHaveCount(0);
  });
});
