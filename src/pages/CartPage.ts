import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectProductInCart(productName: string) {
    await expect(this.page.locator('[data-test="inventory-item-name"]')).toHaveText(productName);
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}
