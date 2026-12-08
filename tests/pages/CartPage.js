export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartTitle = page.locator('[data-test="title"]');
    this.cartList = page.locator('[data-test="cart-list"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.cartQuantityLabel = page.locator('[data-test="cart-quantity-label"]');
    this.cartDescriptionLabel = page.locator('[data-test="cart-desc-label"]');
    this.cartQuantities = page.locator('[data-test="item-quantity"]');
    this.cartProductNames = page.locator('[data-test="inventory-item-name"]');
    this.cartProductPrices = page.locator('[data-test="inventory-item-price"]');
    this.removeButtons = page.locator('button[data-test^="remove-"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async open() {
    await this.cartLink.click();
  }

  async removeProduct(productId) {
    await this.page.locator(`[data-test="remove-${productId}"]`).click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}
