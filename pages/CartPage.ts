import { Page, Locator } from '@playwright/test';

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly cartHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.cartHeading = page.getByRole('heading', { name: /Shopping Cart/ });
  }

  /**
   * Opens the shopping cart.
   * @returns Promise<void>
   */
  async openCart(): Promise<void> {
    await this.page.getByRole('link', { name: /Shopping Cart/ }).click();
  }

  /**
   * Verifies that the shopping cart page is displayed.
   * @returns Promise<boolean>
   */
  async isCartPageExists(): Promise<boolean> {
    return await this.cartHeading.isVisible();
  }

  /**
   * Verifies that the expected product is in the cart.
   * @param productName - Product name
   * @returns Promise<boolean>
   */
  async isProductInCart(productName: string): Promise<boolean> {
    return await this.page.getByRole('row').filter({ hasText: productName }).getByRole('link', { name: productName, exact: true }).first().isVisible();
  }

  /**
   * Gets the quantity entered for the expected product.
   * @returns Promise<string>
   */
  async getQuantity(productName: string): Promise<string> {
    return await this.page.getByRole('row').filter({ hasText: productName }).getByRole('textbox').inputValue();
  }

  /**
   * Verifies the cart product price and total.
   * @param unitPrice - Expected unit price
   * @param totalPrice - Expected total price
   * @returns Promise<boolean>
   */
  async verifyPrices(productName: string, unitPrice: string, totalPrice: string): Promise<boolean> {
    const productRow = this.page.getByRole('row').filter({ hasText: productName });
    const totalRow = this.page.getByRole('row').filter({
      has: this.page.getByText('Total:', { exact: true })
    });
    const unitPriceCell = await productRow.getByRole('cell').nth(4).innerText();
    const productTotalCell = await productRow.getByRole('cell').nth(5).innerText();
    const cartTotalCell = await totalRow.getByRole('cell').last().innerText();

    return unitPriceCell === unitPrice && productTotalCell === totalPrice && cartTotalCell === totalPrice;
  }
}
