export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('[data-test="inventory-item"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
    this.addToCartButtons = page.locator('button[data-test^="add-to-cart-"]');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  getAddToCartButton(productId) {
    return this.page.locator(`[data-test="add-to-cart-${productId}"]`);
  }

  getRemoveButton(productId) {
    return this.page.locator(`[data-test="remove-${productId}"]`);
  }

  async addProduct(productId) {
    await this.getAddToCartButton(productId).click();
  }

  async removeProduct(productId) {
    await this.getRemoveButton(productId).click();
  }

  async sortByPriceLowToHigh() {
    await this.sortSelect.selectOption('lohi');
  }
}
