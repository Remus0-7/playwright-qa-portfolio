class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.itemName = page.locator('.cart_item [data-test="inventory-item-name"]');
        this.itemPrice = page.locator('.cart_item [data-test="inventory-item-price"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}

module.exports = { CartPage };