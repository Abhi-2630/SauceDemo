# SauceDemo Checkout Module Test Plan

## Application Overview

Manual test plan for SauceDemo checkout, from the information form through overview, order completion, and cancellation. Each case assumes a fresh browser/session state unless noted, uses standard_user / secret_sauce, and must be run independently. Observed checkout validations are required-field checks in order; a whitespace-only postal code was accepted and is recorded as a validation gap to review. Price calculations observed: Backpack $29.99, Onesie $7.99, Bike Light $9.99; subtotal $47.97, tax $3.84, total $51.81 for those three products. No automation code is requested.

## Test Scenarios

### 1. Checkout Information and Validation

**Seed:** `tests/login.spec.js`

#### 1.1. CHK-001 | Checkout information page UI | Priority: High | Preconditions: logged in as standard_user with Sauce Labs Backpack in cart | Test Data: standard_user / secret_sauce; product Sauce Labs Backpack

**File:** `Manual test case`

**Steps:**
  1. Log in, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: Checkout: Your Information page is displayed.
    - expect: First Name, Last Name, and Zip/Postal Code fields are visible and editable.
    - expect: Continue and Cancel controls are visible; the cart badge remains 1.

#### 1.2. CHK-002 | Continue with valid checkout information | Priority: High | Preconditions: fresh login and non-empty cart | Test Data: First Name=Ada; Last Name=Lovelace; Zip/Postal Code=10001

**File:** `Manual test case`

**Steps:**
  1. Open checkout from a cart containing Sauce Labs Backpack, enter all supplied values, and select Continue.
    - expect: Checkout: Overview page opens without a validation error.
    - expect: The entered information is accepted and the cart item is present in the overview.

#### 1.3. CHK-003 | Require first name | Priority: High | Preconditions: fresh login and non-empty cart | Test Data: First Name=empty; Last Name=Lovelace; Zip/Postal Code=10001

**File:** `Manual test case`

**Steps:**
  1. Open checkout, leave First Name blank, fill Last Name and Zip/Postal Code, then select Continue.
    - expect: Checkout remains on Your Information.
    - expect: A visible error states that First Name is required.
    - expect: No order overview is shown.

#### 1.4. CHK-004 | Require last name | Priority: High | Preconditions: fresh login and non-empty cart | Test Data: First Name=Ada; Last Name=empty; Zip/Postal Code=10001

**File:** `Manual test case`

**Steps:**
  1. Open checkout, enter First Name and Zip/Postal Code but leave Last Name blank, then select Continue.
    - expect: Checkout remains on Your Information.
    - expect: A visible error states that Last Name is required.
    - expect: No order overview is shown.

#### 1.5. CHK-005 | Require postal code | Priority: High | Preconditions: fresh login and non-empty cart | Test Data: First Name=Ada; Last Name=Lovelace; Zip/Postal Code=empty

**File:** `Manual test case`

**Steps:**
  1. Open checkout, enter First Name and Last Name, leave Zip/Postal Code blank, and select Continue.
    - expect: Checkout remains on Your Information.
    - expect: A visible error states that Postal Code is required.
    - expect: No order overview is shown.

#### 1.6. CHK-006 | Validate all fields when form is empty | Priority: High | Preconditions: fresh login and non-empty cart | Test Data: First Name=empty; Last Name=empty; Zip/Postal Code=empty

**File:** `Manual test case`

**Steps:**
  1. Open checkout and select Continue without entering any values.
    - expect: Checkout remains on Your Information.
    - expect: The first missing required value is identified with a visible First Name is required error.
    - expect: After addressing each field in sequence and retrying, Last Name and then Postal Code required errors are shown.

#### 1.7. CHK-007 | Reject whitespace-only postal code | Priority: Medium | Preconditions: fresh login and non-empty cart | Test Data: First Name=Ada; Last Name=Lovelace; Zip/Postal Code=spaces only

**File:** `Manual test case`

**Steps:**
  1. Enter valid first and last names, enter only spaces in Zip/Postal Code, and select Continue.
    - expect: Expected: whitespace-only postal code is rejected with a clear validation message and checkout does not advance.
    - expect: Observed during exploration: SauceDemo accepted a whitespace-only postal code and advanced to Overview; log this as a validation gap/product decision if reproducible.

#### 1.8. CHK-008 | Handle invalid or boundary checkout values | Priority: Medium | Preconditions: fresh login and non-empty cart | Test Data: First Name with leading/trailing spaces; Last Name with hyphen/apostrophe; postal code with valid locale-appropriate letters/numbers

**File:** `Manual test case`

**Steps:**
  1. Enter representative boundary-but-valid identity and postal values, then select Continue.
    - expect: Values are accepted without unexpected truncation or corruption, or field-specific format rules are clearly communicated.
    - expect: No generic application error or loss of the cart occurs.
    - expect: Confirm the supported postal formats with product requirements; SauceDemo's observed form primarily enforces non-empty values.

### 2. Checkout Overview, Totals, Completion, and Cancel

**Seed:** `tests/login.spec.js`

#### 2.1. CHK-009 | Verify overview contents and item details | Priority: High | Preconditions: fresh login with Backpack in cart and valid checkout information entered | Test Data: Sauce Labs Backpack; Ada Lovelace; 10001

**File:** `Manual test case`

**Steps:**
  1. Continue from the information page to Checkout: Overview.
    - expect: Overview heading and item list are displayed.
    - expect: Product name, quantity, and price match the cart contents; Backpack quantity is 1 and price is $29.99.
    - expect: Payment Information and Shipping Information are displayed, along with Item total, Tax, and Total.
    - expect: Cancel and Finish controls are available.

#### 2.2. CHK-010 | Verify one-item price, tax, and total calculations | Priority: High | Preconditions: fresh login with only Backpack in cart | Test Data: Backpack=$29.99; expected tax=$2.40; expected total=$32.39

**File:** `Manual test case`

**Steps:**
  1. Complete valid checkout information and inspect the overview price summary.
    - expect: Item total is $29.99.
    - expect: Tax is $2.40 (rounded to currency precision).
    - expect: Total is $32.39 and equals item total plus tax.

#### 2.3. CHK-011 | Verify multi-item price, tax, and total calculations | Priority: High | Preconditions: fresh login and empty cart before setup | Test Data: Backpack=$29.99; Onesie=$7.99; Bike Light=$9.99; subtotal=$47.97; tax=$3.84; total=$51.81

**File:** `Manual test case`

**Steps:**
  1. Add the three specified products, open the cart, complete valid checkout information, and inspect the overview.
    - expect: All three products appear with quantity 1 and the correct individual prices.
    - expect: Item total is $47.97.
    - expect: Tax is $3.84.
    - expect: Total is $51.81 and equals item total plus tax.

#### 2.4. CHK-012 | Finish order and verify confirmation | Priority: Critical | Preconditions: fresh login with at least one product and valid checkout information | Test Data: Backpack; Ada Lovelace; 10001

**File:** `Manual test case`

**Steps:**
  1. Proceed to Checkout: Overview and select Finish.
    - expect: Checkout: Complete! confirmation page is displayed.
    - expect: A clear 'Thank you for your order!' confirmation message is visible.
    - expect: The cart is empty after successful completion.
    - expect: No duplicate or stale order items remain in the cart.

#### 2.5. CHK-013 | Cancel from checkout information | Priority: High | Preconditions: fresh login with at least one product; currently on Your Information | Test Data: Sauce Labs Backpack

**File:** `Manual test case`

**Steps:**
  1. Select Cancel on Checkout: Your Information.
    - expect: The user returns to the cart page.
    - expect: The previously added product remains in the cart with its correct quantity and price.
    - expect: No order is placed.

#### 2.6. CHK-014 | Cancel from checkout overview | Priority: High | Preconditions: fresh login with at least one product and valid information; currently on Overview | Test Data: Sauce Labs Backpack

**File:** `Manual test case`

**Steps:**
  1. Select Cancel on Checkout: Overview.
    - expect: The user returns to the inventory page.
    - expect: The cart contents are preserved; observed behavior retained the cart badge and item.
    - expect: No order confirmation is shown and no order is submitted.

#### 2.7. CHK-015 | Empty-cart checkout behavior | Priority: Medium | Preconditions: fresh login with an empty cart | Test Data: no products; valid customer information if the form is reachable

**File:** `Manual test case`

**Steps:**
  1. Open the cart while empty and inspect Checkout availability; if enabled, select Checkout and attempt to continue with valid information.
    - expect: Behavior matches the product's documented policy for an empty order (preferably checkout is blocked with an explanatory message).
    - expect: Observed during prior exploration: checkout was enabled and navigated to Your Information; confirm whether this is intended before treating it as a defect.
    - expect: An empty order must not be completed accidentally.
