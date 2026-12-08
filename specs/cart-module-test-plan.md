# SauceDemo Shopping Cart Module Test Plan

## Application Overview

Manual functional test plan for the SauceDemo shopping cart. Each case is independent and starts in a fresh browser/app state. Authenticated cases sign in with standard_user / secret_sauce and establish their own cart contents. Observed behavior to review: an empty cart shows no item rows and a Cart, empty label, but Checkout remains enabled and navigates to Checkout: Your Information. The expected empty-cart checkout policy should be confirmed; the negative case below treats preventing checkout without items as the desired behavior.

## Test Scenarios

### 1. Cart page and item validation

**Seed:** `tests/login.spec.js`

#### 1.1. TC-CART-001 | Open the cart page from the product catalog | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state. Test data: standard_user / secret_sauce; one Sauce Labs Backpack.
    - expect: The user is signed in and the product catalog is displayed with an empty cart.
  2. Add Sauce Labs Backpack and open the shopping cart using the cart icon.
    - expect: The URL is the cart page.
    - expect: The page title is Your Cart and the Backpack is listed.

#### 1.2. TC-CART-002 | Verify cart page layout and controls | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, add one product, and open the cart. Test data: Sauce Labs Onesie.
    - expect: The cart page is displayed with one product.
  2. Inspect the page heading, cart table headings, product row, and available actions.
    - expect: The page displays Your Cart and the QTY and Description headings.
    - expect: The item row displays quantity, product details, price, and a Remove control.
    - expect: Continue Shopping and Checkout buttons are visible and usable.

#### 1.3. TC-CART-003 | Verify product name, price, and quantity in the cart | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, add one product, and open the cart. Test data: one Sauce Labs Onesie ($7.99).
    - expect: The cart page is displayed.
  2. Check the item row and cart badge.
    - expect: Sauce Labs Onesie is listed with price $7.99 and quantity 1.
    - expect: The cart badge shows 1 item.
    - expect: The row has a Remove control.

#### 1.4. TC-CART-004 | Verify multiple products and quantities in the cart | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, add Sauce Labs Onesie, Sauce Labs Bike Light, and Sauce Labs Backpack, then open the cart. Test data: Onesie $7.99, Bike Light $9.99, Backpack $29.99.
    - expect: The cart badge shows 3 items.
  2. Review all cart rows, names, prices, and quantities.
    - expect: Exactly three distinct products are listed: Sauce Labs Onesie, Sauce Labs Bike Light, and Sauce Labs Backpack.
    - expect: Each row shows the correct price and quantity 1.
    - expect: The cart badge count equals the number of listed products.

### 2. Cart actions and navigation

**Seed:** `tests/login.spec.js`

#### 2.1. TC-CART-005 | Remove one product from a multi-item cart | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, add Sauce Labs Onesie and Sauce Labs Bike Light, and open the cart. Test data: remove Onesie; retain Bike Light.
    - expect: Both products are listed and the badge shows 2 items.
  2. Select Remove for Sauce Labs Onesie.
    - expect: The Onesie row is removed from the cart.
    - expect: The Bike Light remains with quantity 1 and price $9.99.
    - expect: The cart badge decreases to 1.

#### 2.2. TC-CART-006 | Continue shopping returns to inventory and preserves cart | Priority: P2

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, add one Sauce Labs Backpack, and open the cart. Test data: one Backpack.
    - expect: The cart badge shows 1 item and the Backpack is listed.
  2. Select Continue Shopping.
    - expect: The user returns to the product inventory page.
    - expect: The Backpack remains selected, its catalog action is Remove, and the cart badge remains 1.

#### 2.3. TC-CART-007 | Checkout button navigates to checkout information | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, add one Sauce Labs Backpack, and open the cart. Test data: one Backpack.
    - expect: The cart is nonempty and the Checkout button is available.
  2. Select Checkout.
    - expect: The user navigates to the checkout information step.
    - expect: The Checkout: Your Information form displays First Name, Last Name, and Zip/Postal Code fields.

#### 2.4. TC-CART-008 | Empty cart displays no item rows and an empty badge | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, and do not add products. Test data: none.
    - expect: The catalog cart is empty.
  2. Open the cart and inspect its contents and actions.
    - expect: The cart badge is labeled Cart, empty and no item rows are present.
    - expect: Continue Shopping and Checkout are visible in the current application behavior.
    - expect: No stale product details remain from a previous cart state.

#### 2.5. TC-CART-009 | Prevent checkout from an empty cart | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, and open the empty cart. Test data: no products.
    - expect: The cart has no item rows and no badge count.
  2. Select Checkout from the empty cart and inspect the resulting page.
    - expect: Expected requirement: checkout is blocked, the user remains on the cart page, and no order can be created without an item.
    - expect: Observed live behavior: Checkout remains enabled and navigates to Checkout: Your Information. Treat this as a product-spec discrepancy or defect until the intended behavior is confirmed.

### 3. Negative and edge cases

**Seed:** `tests/login.spec.js`

#### 3.1. TC-CART-010 | Unauthenticated user cannot open the cart directly | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser session with no authenticated user. Test data: direct URL https://www.saucedemo.com/cart.html.
    - expect: The user is not signed in.
  2. Navigate directly to the cart URL.
    - expect: The application redirects to the login page or otherwise requires authentication.
    - expect: The page displays an access/login error and cart contents are not exposed.

#### 3.2. TC-CART-011 | Removing the last item clears cart contents and badge | Priority: P1

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, add one Sauce Labs Backpack, and open the cart. Test data: one Backpack.
    - expect: The cart contains one Backpack and the badge shows 1.
  2. Select Remove for the Backpack.
    - expect: The Backpack row disappears and no item rows remain.
    - expect: The cart badge returns to Cart, empty.
    - expect: Continue Shopping remains available; no stale item details are displayed.

#### 3.3. TC-CART-012 | Cart contents remain consistent after page reload | Priority: P2

**File:** `specs/cart-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in with standard_user / secret_sauce, add Sauce Labs Onesie and Sauce Labs Backpack, and open the cart. Test data: Onesie $7.99, Backpack $29.99; quantity 1 each.
    - expect: The cart shows two items and badge count 2.
  2. Reload the cart page and recheck item rows and badge.
    - expect: Both items remain listed with their original prices and quantities.
    - expect: The badge remains 2 and the cart layout/actions remain available.
