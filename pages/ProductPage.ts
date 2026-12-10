import { Page, Locator } from '@playwright/test';

export class ProductPage {
  private readonly page: Page;

  // Locators
  private readonly productHeading: Locator;
  private readonly productPrice: Locator;
  private readonly quantityField: Locator;
  private readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.productHeading = page.getByRole('heading', { level: 1 });
    this.productPrice = page.locator('#content').getByRole('heading', { level: 2 }).first();
    this.quantityField = page.locator('input[name="quantity"]');
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
  }

  /**
   * Verifies that the product details page is displayed.
   * @param productName - Product name
   * @returns Promise<boolean>
   */
  async isProductPageExists(productName: string): Promise<boolean> {
    const heading = this.page.getByRole('heading', { name: productName, level: 1, exact: true });
    await heading.waitFor({ state: 'visible', timeout: 10000 });
    return true;
  }

  async getPrice(): Promise<string> {
    return (await this.productPrice.innerText()).trim();
  }

  /**
   * Sets the requested quantity and adds the product to the cart.
   * @param quantity - Quantity to add
   * @returns Promise<void>
   */
  async addToCart(quantity: number): Promise<void> {
    await this.quantityField.fill(quantity.toString());
    await this.addToCartButton.click();
  }
}
