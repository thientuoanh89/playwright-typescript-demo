import { test } from '@playwright/test';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { LoginPage } from '../src/pages/LoginPage';

test('standard user can buy a backpack', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login();

  await inventoryPage.expectLoaded();
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await inventoryPage.openCart();

  await cartPage.expectProductInCart('Sauce Labs Backpack');
  await cartPage.checkout();

  await checkoutPage.fillCustomerInformation('Oanh', 'Phan', '700000');
  await checkoutPage.completeOrder();
  await checkoutPage.expectOrderCompleted();
});
