# SauceDemo Product Module Test Plan

## Application Overview

Manual functional test plan for the SauceDemo product catalog at https://www.saucedemo.com/inventory.html. Covers catalog content, exact product names and prices, price-low-to-high sorting, add/remove actions, cart badge counts, and negative/edge conditions. Each case is independent and begins in a fresh browser/app state. Authenticated catalog tests use standard_user / secret_sauce; no automation code is included.

## Test Scenarios

### 1. Product listing and product data

**Seed:** `tests/login.spec.js`

#### 1.1. TC-PROD-001 | Catalog displays all products in default alphabetical order | Priority: P1

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and sign in as standard_user / secret_sauce. Test data: none.
    - expect: The Products catalog is displayed and the cart is empty.
  2. Count the displayed catalog cards and review product names in their initial order.
    - expect: Exactly six distinct product cards are displayed.
    - expect: Default order is Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red).
    - expect: Each card displays a product name, price, and Add to cart control.

#### 1.2. TC-PROD-002 | Validate every product name and displayed price | Priority: P1

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and sign in as standard_user / secret_sauce. Test data: expected catalog name-price pairs.
    - expect: The Products catalog shows six products.
  2. Compare each displayed product name and price to the expected catalog data.
    - expect: Sauce Labs Backpack — $29.99.
    - expect: Sauce Labs Bike Light — $9.99.
    - expect: Sauce Labs Bolt T-Shirt — $15.99.
    - expect: Sauce Labs Fleece Jacket — $49.99.
    - expect: Sauce Labs Onesie — $7.99.
    - expect: Test.allTheThings() T-Shirt (Red) — $15.99.
    - expect: Each product appears once, and each price is displayed as a dollar amount with two decimal places.

### 2. Product sorting

**Seed:** `tests/login.spec.js`

#### 2.1. TC-SORT-001 | Sort all products by price from low to high | Priority: P1

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and sign in as standard_user / secret_sauce. Test data: sort option Price (low to high).
    - expect: The catalog is displayed with all six products.
  2. Select Price (low to high) from the product sort control and inspect product names and prices in displayed order.
    - expect: The selected option is Price (low to high).
    - expect: All six products remain visible and are ordered by nondecreasing price: Sauce Labs Onesie ($7.99), Sauce Labs Bike Light ($9.99), the two $15.99 T-shirts, Sauce Labs Backpack ($29.99), Sauce Labs Fleece Jacket ($49.99).
    - expect: The two products priced $15.99 are adjacent; either order within this equal-price pair is acceptable.

### 3. Add to cart, remove from cart, and badge count

**Seed:** `tests/login.spec.js`

#### 3.1. TC-CART-001 | Add one product and verify its selected state and badge | Priority: P1

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in as standard_user / secret_sauce, and verify an empty cart. Test data: Sauce Labs Onesie.
    - expect: The cart badge indicates an empty cart before adding a product.
  2. Select Add to cart for Sauce Labs Onesie.
    - expect: The Onesie control changes to Remove.
    - expect: The cart badge displays 1 item.

#### 3.2. TC-CART-002 | Add multiple distinct products and verify badge increments | Priority: P1

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in as standard_user / secret_sauce, and verify an empty cart. Test data: Sauce Labs Onesie, Sauce Labs Bike Light, Sauce Labs Backpack.
    - expect: The cart badge indicates an empty cart.
  2. Add Sauce Labs Onesie, then Sauce Labs Bike Light, then Sauce Labs Backpack, checking the badge after each addition.
    - expect: The badge increments from 1 to 2 to 3, matching the number of distinct selected products.
    - expect: Each selected product shows Remove; unselected products remain available to add.
    - expect: No duplicate line is created for any selected product.

#### 3.3. TC-CART-003 | Remove one selected product without affecting other cart items | Priority: P1

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in as standard_user / secret_sauce, and add Sauce Labs Onesie and Sauce Labs Bike Light. Test data: remove Sauce Labs Onesie; retain Sauce Labs Bike Light.
    - expect: The cart badge displays 2 items, and both selected product controls display Remove.
  2. Select Remove for Sauce Labs Onesie.
    - expect: The Onesie control returns to Add to cart.
    - expect: The cart badge decreases to 1.
    - expect: The Bike Light remains selected and its control still displays Remove.

#### 3.4. TC-CART-004 | Remove the final selected product and verify the empty badge state | Priority: P1

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in as standard_user / secret_sauce, and add one Sauce Labs Backpack. Test data: Sauce Labs Backpack.
    - expect: The cart badge displays 1 item and the backpack control displays Remove.
  2. Select Remove for Sauce Labs Backpack.
    - expect: The backpack control returns to Add to cart.
    - expect: The cart badge returns to the application's empty-cart display; it must not show a stale positive count.

#### 3.5. TC-CART-005 | Verify add-remove-add state transitions for the same product | Priority: P2

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in as standard_user / secret_sauce, and verify an empty cart. Test data: Sauce Labs Bike Light.
    - expect: The Bike Light control displays Add to cart and the badge is empty.
  2. Add the Bike Light, remove it, then add it again, checking the product control and badge after each action.
    - expect: After add: the control displays Remove and the badge is 1.
    - expect: After remove: the control displays Add to cart and the badge is empty.
    - expect: After re-add: the control displays Remove and the badge is 1, with no duplicate item.

### 4. Negative and edge cases

**Seed:** `tests/login.spec.js`

#### 4.1. TC-EDGE-001 | Verify product listing is not accessible without authentication | Priority: P1

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser session with no authenticated user. Test data: directly navigate to https://www.saucedemo.com/inventory.html.
    - expect: No authenticated catalog is present before navigation.
  2. Navigate directly to the inventory URL without signing in.
    - expect: The application redirects to the login page or otherwise requires authentication.
    - expect: Product cards and add-to-cart actions are not available to the unauthenticated session.

#### 4.2. TC-EDGE-002 | Confirm sorting preserves cart selection and badge count | Priority: P2

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, sign in as standard_user / secret_sauce, and add Sauce Labs Onesie and Sauce Labs Bike Light. Test data: sort option Price (low to high).
    - expect: The cart badge displays 2 and both selected products show Remove.
  2. Change the sort option to Price (low to high).
    - expect: The catalog reorders by nondecreasing price and continues to display all six products.
    - expect: The cart badge remains 2 and both selected products remain selected with Remove controls.

#### 4.3. TC-EDGE-003 | Verify equal-price products do not break ascending sort | Priority: P2

**File:** `specs/product-module-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and sign in as standard_user / secret_sauce. Test data: Price (low to high); Sauce Labs Bolt T-Shirt and Test.allTheThings() T-Shirt (Red), both priced $15.99.
    - expect: The catalog displays all six products with their prices.
  2. Select Price (low to high) and compare each successive displayed price.
    - expect: Displayed prices never decrease from one product to the next.
    - expect: Both $15.99 T-shirts appear adjacent; neither must have a fixed position relative to the other.
    - expect: No product is omitted or duplicated when equal-price entries are sorted.
