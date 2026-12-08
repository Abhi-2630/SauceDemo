# SauceDemo E-commerce Application Test Plan

## Application Overview

Manual functional test plan for https://www.saucedemo.com/ covering authentication, catalog listing and sorting, cart operations and validation, checkout, order confirmation, and logout. Every test is independent and starts in a fresh browser/app state unless stated otherwise. Use the documented standard_user / secret_sauce account for purchase flows. No automation code is included.

## Test Scenarios

### 1. Login functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC-LOGIN-01 | Successful login with valid credentials | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start with a fresh browser session at https://www.saucedemo.com/ with no authenticated user. Test data: username standard_user; password secret_sauce.
    - expect: The Swag Labs login form is displayed with username, password, and Login controls.
  2. Enter standard_user in Username and secret_sauce in Password, then select Login.
    - expect: Login succeeds and the Products catalog is displayed.
    - expect: The URL changes to the inventory page and the cart is initially empty.

#### 1.2. TC-LOGIN-02 | Login rejected when username is missing | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start with a fresh browser session at the login page. Test data: blank username; password secret_sauce.
    - expect: The login form is displayed and no user is authenticated.
  2. Leave Username blank, enter secret_sauce in Password, and select Login.
    - expect: Login is rejected and an inline error indicates that the username is required.
    - expect: The user remains on the login page.

#### 1.3. TC-LOGIN-03 | Login rejected when password is missing | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start with a fresh browser session at the login page. Test data: username standard_user; blank password.
    - expect: The login form is displayed and no user is authenticated.
  2. Enter standard_user in Username, leave Password blank, and select Login.
    - expect: Login is rejected and an inline error indicates that the password is required.
    - expect: The user remains on the login page.

#### 1.4. TC-LOGIN-04 | Login rejected for invalid credentials | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start with a fresh browser session at the login page. Test data: username invalid_user; password invalid_password.
    - expect: The login form is displayed and no user is authenticated.
  2. Enter invalid_user and invalid_password, then select Login.
    - expect: Login is rejected with a clear invalid-credentials error.
    - expect: The user remains on the login page and the product catalog is not accessible as an authenticated user.

#### 1.5. TC-LOGIN-05 | Login rejected for locked-out account | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start with a fresh browser session at the login page. Test data: username locked_out_user; password secret_sauce.
    - expect: The login form is displayed.
  2. Enter locked_out_user and secret_sauce, then select Login.
    - expect: Login is rejected with a locked-out-user message.
    - expect: The user remains on the login page.

### 2. Product listing and sorting

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC-CATALOG-01 | Verify product listing and default ordering | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state. Log in using standard_user / secret_sauce. Test data: none.
    - expect: The Products catalog is displayed with six products and the default Name (A to Z) sort selection.
  2. Review all product names and their displayed prices in catalog order.
    - expect: Products appear alphabetically: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red).
    - expect: Each product has a name, price, and an Add to cart control.

#### 2.2. TC-SORT-01 | Sort products by name descending | Priority: P2

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and log in as standard_user / secret_sauce. Test data: sort option Name (Z to A).
    - expect: The product catalog is visible.
  2. Select Name (Z to A) from the product sort control.
    - expect: The selected sort option is Name (Z to A).
    - expect: Products are ordered alphabetically in reverse: Test.allTheThings() T-Shirt (Red), Sauce Labs Onesie, Sauce Labs Fleece Jacket, Sauce Labs Bolt T-Shirt, Sauce Labs Bike Light, Sauce Labs Backpack.

#### 2.3. TC-SORT-02 | Sort products by price ascending | Priority: P2

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and log in as standard_user / secret_sauce. Test data: sort option Price (low to high).
    - expect: The product catalog is visible.
  2. Select Price (low to high) from the product sort control.
    - expect: The selected sort option is Price (low to high).
    - expect: Products are ordered by nondecreasing displayed price; Sauce Labs Onesie is first and Sauce Labs Fleece Jacket is last.

#### 2.4. TC-SORT-03 | Sort products by price descending | Priority: P2

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and log in as standard_user / secret_sauce. Test data: sort option Price (high to low).
    - expect: The product catalog is visible.
  2. Select Price (high to low) from the product sort control.
    - expect: The selected sort option is Price (high to low).
    - expect: Products are ordered by nonincreasing displayed price; Sauce Labs Fleece Jacket is first and Sauce Labs Onesie is last.

### 3. Add to Cart, Remove from Cart, and Cart validation

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC-CART-01 | Add multiple products from the catalog | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and log in as standard_user / secret_sauce with an empty cart. Test data: Sauce Labs Backpack and Sauce Labs Bike Light.
    - expect: The catalog is displayed and the cart badge indicates an empty cart.
  2. Select Add to cart for Sauce Labs Backpack and Sauce Labs Bike Light.
    - expect: Each selected product's control changes to Remove.
    - expect: The cart badge shows 2 items.

#### 3.2. TC-CART-02 | Remove a product from the catalog | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and log in as standard_user / secret_sauce. Test data: Sauce Labs Backpack.
    - expect: The catalog is displayed with an empty cart.
  2. Add Sauce Labs Backpack to the cart, then select its Remove control.
    - expect: The product is removed from the cart and its catalog control returns to Add to cart.
    - expect: The cart badge returns to empty/zero.

#### 3.3. TC-CART-03 | Validate cart contents, quantity, and price | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and log in as standard_user / secret_sauce with an empty cart. Test data: one Sauce Labs Backpack.
    - expect: The product catalog is displayed.
  2. Add one Sauce Labs Backpack and open the cart.
    - expect: The cart contains exactly one line item for Sauce Labs Backpack with quantity 1 and price $29.99.
    - expect: The cart badge shows 1 item.
    - expect: The item has a Remove control; Continue Shopping and Checkout controls are available.

#### 3.4. TC-CART-04 | Remove an item in the cart and validate the empty cart | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and log in as standard_user / secret_sauce. Test data: one Sauce Labs Backpack.
    - expect: The product catalog is displayed with an empty cart.
  2. Add the backpack, open the cart, and select Remove for the backpack.
    - expect: The backpack is no longer listed, the cart badge is empty/zero, and the cart has no item rows.
    - expect: Continue Shopping remains available; checkout must not complete an order with no items.

### 4. Checkout functionality

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC-CHECKOUT-01 | Checkout rejects blank customer information | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, log in as standard_user / secret_sauce, add one Sauce Labs Backpack, and open Checkout. Test data: first name blank; last name blank; postal code blank.
    - expect: The Checkout: Your Information form is displayed with First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all fields blank and select Continue.
    - expect: Checkout does not advance and an error identifies First Name as required.
    - expect: The information form remains available for correction.

#### 4.2. TC-CHECKOUT-02 | Checkout rejects missing last name | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, log in as standard_user / secret_sauce, add one Sauce Labs Backpack, and open Checkout. Test data: first name Ada; last name blank; postal code 10001.
    - expect: The checkout information form is displayed.
  2. Enter the specified data and select Continue.
    - expect: Checkout does not advance and an error identifies Last Name as required.

#### 4.3. TC-CHECKOUT-03 | Checkout rejects missing postal code | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, log in as standard_user / secret_sauce, add one Sauce Labs Backpack, and open Checkout. Test data: first name Ada; last name Lovelace; postal code blank.
    - expect: The checkout information form is displayed.
  2. Enter the specified data and select Continue.
    - expect: Checkout does not advance and an error identifies Zip/Postal Code as required.

#### 4.4. TC-CHECKOUT-04 | Cancel checkout and retain the cart | Priority: P2

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, log in as standard_user / secret_sauce, add one Sauce Labs Backpack, open the cart, then select Checkout. Test data: one backpack; no customer details entered.
    - expect: The Checkout: Your Information form is displayed.
  2. Select Cancel.
    - expect: The user returns to the cart without placing an order.
    - expect: The backpack remains in the cart with quantity 1.

### 5. Order confirmation

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC-ORDER-01 | Verify order overview items, payment, shipping, and totals | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, log in as standard_user / secret_sauce, add one Sauce Labs Backpack, and submit valid checkout information. Test data: Ada Lovelace; postal code 10001; backpack price $29.99.
    - expect: The Checkout: Overview page is displayed with the backpack and quantity 1.
  2. Review payment, shipping, item subtotal, tax, and total before finishing.
    - expect: Payment information displays SauceCard #31337 and shipping displays Free Pony Express Delivery!.
    - expect: Item total is $29.99, tax is $2.40, and total is $32.39.
    - expect: The Finish and Cancel controls are available.

#### 5.2. TC-ORDER-02 | Complete purchase and verify confirmation | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, log in as standard_user / secret_sauce, add one Sauce Labs Backpack, and complete checkout using Ada Lovelace, postal code 10001. Test data: one backpack; expected total $32.39.
    - expect: The Checkout: Overview page shows the correct item, quantity, and total.
  2. Select Finish and inspect the completion page.
    - expect: The Checkout: Complete! page displays Thank you for your order! and the dispatch confirmation message.
    - expect: The cart is empty.
    - expect: Back Home is available and returns to the Products catalog.

### 6. Logout functionality

**Seed:** `tests/seed.spec.ts`

#### 6.1. TC-LOGOUT-01 | Log out from the product catalog | Priority: P1

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state and log in as standard_user / secret_sauce. Test data: none.
    - expect: The authenticated Products catalog is displayed.
  2. Open the navigation menu and select Logout.
    - expect: The user is returned to the Swag Labs login page.
    - expect: The username and password fields are available and authenticated catalog content is no longer displayed.

#### 6.2. TC-LOGOUT-02 | Log out after order completion | Priority: P2

**File:** `specs/saucedemo-test-plan.md`

**Steps:**
  1. Preconditions: Start from a fresh browser/app state, log in as standard_user / secret_sauce, and complete a valid purchase until the order confirmation page. Test data: one backpack; Ada Lovelace; postal code 10001.
    - expect: The order completion page is displayed while the session is authenticated.
  2. Open the navigation menu and select Logout.
    - expect: The user is returned to the login page and the prior authenticated session is no longer active.
