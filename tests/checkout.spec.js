const { test, expect } = require('@playwright/test');
const {LoginPage} =require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test.describe('Checkout Flow', () => {
    test('Processing the complete purchase through to completion', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.load();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory\.html/);

        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');

        await inventoryPage.openCart();
        await expect(page).toHaveURL(/.*cart\.html/);
        await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');

        await cartPage.proceedToCheckout();
        await expect(page).toHaveURL(/.*checkout-step-one\.html/);

        await checkoutPage.fillCustomerInfo('Tom', 'Riddle', 'LT-010');
        await expect(page).toHaveURL(/.*checkout-step-two\.html/);
        await expect(checkoutPage.totalLabel).toBeVisible();
        await expect(checkoutPage.totalLabel).toContainText('Total: $32.39');

        await checkoutPage.finishOrder();
        await expect(page).toHaveURL(/.*checkout-complete\.html/);
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    });
});