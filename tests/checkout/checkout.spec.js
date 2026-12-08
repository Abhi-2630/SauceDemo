// spec: specs/checkout-module-test-plan.md
// seed: tests/login/login.spec.js
import { test, expect } from '../../fixtures/testFixture.js';
import { addProductsToCart, signIn } from '../../utils/commonUtils.js';

async function signInAndOpenCheckout({
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  credentials,
  productIds,
}) {
  // Log in with the standard demo account for an independent checkout scenario.
  await signIn(loginPage, credentials);
  await expect(inventoryPage.productCards).toHaveCount(6);

  // Add a known product and open checkout from the cart.
  await addProductsToCart(inventoryPage, productIds);
  await cartPage.open();
  await expect(cartPage.cartItems).toHaveCount(productIds.length);
  await cartPage.checkoutButton.click();

  return { inventoryPage, cartPage, checkoutPage };
}

test.describe('Checkout Information and Validation', () => {
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({
    loginPage,
    inventoryPage: pageObject,
    cartPage: cartPageObject,
    checkoutPage: checkoutPageObject,
    users,
    products,
  }) => {
    ({ inventoryPage, cartPage, checkoutPage } = await signInAndOpenCheckout({
      loginPage,
      inventoryPage: pageObject,
      cartPage: cartPageObject,
      checkoutPage: checkoutPageObject,
      credentials: users.valid,
      productIds: products.cartSamples.single,
    }));
  });

  test('displays the checkout information form and actions', async ({ page }) => {
    // Verify navigation to Checkout: Your Information.
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');

    // Verify all required fields and checkout actions are available.
    await expect(checkoutPage.firstNameInput).toBeVisible();
    await expect(checkoutPage.lastNameInput).toBeVisible();
    await expect(checkoutPage.postalCodeInput).toBeVisible();
    await expect(checkoutPage.continueButton).toBeVisible();
    await expect(checkoutPage.cancelButton).toBeVisible();
  });

  test('continues to checkout overview with valid customer information', async ({ page }) => {
    // Enter valid first name, last name, and postal code.
    await checkoutPage.fillInformation('Ada', 'Lovelace', '10001');

    // Continue and verify the overview page is displayed.
    await checkoutPage.continueCheckout();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
  });

  test('requires a first name', async ({ page }) => {
    // Leave First Name untouched while supplying Last Name and postal code.
    await checkoutPage.lastNameInput.fill('Lovelace');
    await expect(checkoutPage.lastNameInput).toHaveValue('Lovelace');
    await checkoutPage.postalCodeInput.fill('10001');
    await expect(checkoutPage.postalCodeInput).toHaveValue('10001');

    // Submit and verify the first-name validation error.
    await checkoutPage.continueCheckout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
  });

  test('requires a last name', async ({ page }) => {
    // Leave Last Name untouched while supplying First Name and postal code.
    await checkoutPage.firstNameInput.fill('Ada');
    await expect(checkoutPage.firstNameInput).toHaveValue('Ada');
    await checkoutPage.postalCodeInput.fill('10001');
    await expect(checkoutPage.postalCodeInput).toHaveValue('10001');

    // Submit and verify the last-name validation error.
    await checkoutPage.continueCheckout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText('Error: Last Name is required');
  });

  test('requires a postal code', async ({ page }) => {
    // Leave postal code untouched while supplying First Name and Last Name.
    await checkoutPage.firstNameInput.fill('Ada');
    await expect(checkoutPage.firstNameInput).toHaveValue('Ada');
    await checkoutPage.lastNameInput.fill('Lovelace');
    await expect(checkoutPage.lastNameInput).toHaveValue('Lovelace');

    // Submit and verify the postal-code validation error.
    await checkoutPage.continueCheckout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required');
  });

  test('cancel returns from checkout information to the cart', async ({ page }) => {
    // Cancel checkout before submitting customer information.
    await checkoutPage.cancelCheckout();

    // Verify the cart page and its product are preserved.
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartProductNames).toHaveText(['Sauce Labs Backpack']);
    await expect(cartPage.cartProductPrices).toHaveText(['$29.99']);
  });
});

test.describe('Checkout Overview, Totals, Completion, and Cancel', () => {
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({
    loginPage,
    inventoryPage: pageObject,
    cartPage: cartPageObject,
    checkoutPage: checkoutPageObject,
    users,
    products,
  }) => {
    ({ inventoryPage, cartPage, checkoutPage } = await signInAndOpenCheckout({
      loginPage,
      inventoryPage: pageObject,
      cartPage: cartPageObject,
      checkoutPage: checkoutPageObject,
      credentials: users.valid,
      productIds: products.cartSamples.single,
    }));
  });

  test('verifies overview product details and price calculations', async ({ page }) => {
    // Enter valid customer information and continue to the overview.
    await checkoutPage.fillInformation('Ada', 'Lovelace', '10001');
    await checkoutPage.continueCheckout();

    // Verify the overview, product details, item total, tax, and final total.
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutPage.overviewItems).toHaveCount(1);
    await expect(checkoutPage.overviewProductNames).toHaveText(['Sauce Labs Backpack']);
    await expect(checkoutPage.overviewProductPrices).toHaveText(['$29.99']);
    await expect(checkoutPage.overviewItemQuantities).toHaveText(['1']);
    await expect(checkoutPage.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkoutPage.tax).toHaveText('Tax: $2.40');
    await expect(checkoutPage.total).toHaveText('Total: $32.39');
  });

  test('finishes the order and displays confirmation', async ({ page }) => {
    // Enter valid customer information and proceed to Checkout: Overview.
    await checkoutPage.fillInformation('Ada', 'Lovelace', '10001');
    await checkoutPage.continueCheckout();
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');

    // Finish the order and verify confirmation and an empty cart badge.
    await checkoutPage.finishOrder();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutPage.title).toHaveText('Checkout: Complete!');
    await expect(checkoutPage.confirmationMessage).toHaveText('Thank you for your order!');
    await expect(checkoutPage.confirmationDetails).toHaveText(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
    );
    await expect(checkoutPage.cartBadge).toHaveCount(0);
  });

  test('cancel returns from checkout overview to inventory and preserves the cart', async ({ page }) => {
    // Enter valid customer information and continue to the overview.
    await checkoutPage.fillInformation('Ada', 'Lovelace', '10001');
    await checkoutPage.continueCheckout();
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');

    // Cancel and verify inventory is shown with the Backpack still selected.
    await checkoutPage.cancelCheckout();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.getRemoveButton('sauce-labs-backpack')).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
