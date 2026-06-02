import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  private readonly title: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText('Products');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async expectLoaded() {
    await expect(this.title).toBeVisible();
  }

  async addProductToCart(productName: string) {
    const product = this.page.locator('[data-test="inventory-item"]').filter({
      has: this.page.getByText(productName)
    });

    await expect(product).toBeVisible();
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
