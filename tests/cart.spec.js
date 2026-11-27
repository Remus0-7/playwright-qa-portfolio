const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');

test.describe('Catalog and cart flow', () => {
    let inventoryPage;
    let cartPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);

        await loginPage.load();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory\.html/);
    });

    test('Add the Sauce Labs Backpack and check the cart', async ({ page }) => {
        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toBeVisible();
        await expect(inventoryPage.cartBadge).toHaveText('1');

        await inventoryPage.openCart();
        await expect(page).toHaveURL(/.*cart\.html/);
        await expect(cartPage.cartItems).toHaveCount(1);
        await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');
        await expect(cartPage.itemPrice).toHaveText('$29.99');
    });
});