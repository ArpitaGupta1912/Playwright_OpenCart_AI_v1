import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
  private readonly page: Page;

  // Locators
  private readonly resultsHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.resultsHeading = page.getByRole('heading', { name: 'Products meeting the search criteria' });
  }

  /**
   * Verifies that search results are displayed.
   * @param productName - Product name that should appear
   * @returns Promise<boolean>
   */
  async isProductVisible(productName: string): Promise<boolean> {
    return await this.page.getByRole('heading', { name: productName, exact: true }).isVisible();
  }

  /**
   * Opens a product from the search results.
   * @param productName - Product name to open
   * @returns Promise<void>
   */
  async openProduct(productName: string): Promise<void> {
    await this.page.getByRole('heading', { name: productName, exact: true }).getByRole('link', { name: productName, exact: true }).click();
  }

  /**
   * Verifies that the search results heading is displayed.
   * @returns Promise<boolean>
   */
  async isSearchResultsPageExists(): Promise<boolean> {
    return await this.resultsHeading.isVisible();
  }
}
