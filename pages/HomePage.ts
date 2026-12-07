import { Page, Locator } from '@playwright/test';

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly myAccountButton: Locator;
  private readonly registerLink: Locator;
  private readonly loginLink: Locator;
  private readonly logoutLink: Locator;
  private readonly searchBox: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.myAccountButton = page.getByRole('button', { name: 'My Account' });
    this.registerLink = page.locator('#top').getByRole('link', { name: 'Register', exact: true });
    this.loginLink = page.locator('#top').getByRole('link', { name: 'Login', exact: true });
    this.logoutLink = page.locator('#top').getByRole('link', { name: 'Logout', exact: true });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button').filter({ hasText: /^$/ });
  }

  /**
   * Opens the My Account menu.
   * @returns Promise<void>
   */
  async clickMyAccount(): Promise<void> {
    await this.myAccountButton.click();
  }

  /**
   * Opens the registration page.
   * @returns Promise<void>
   */
  async clickRegister(): Promise<void> {
    await this.clickMyAccount();
    await this.registerLink.click();
  }

  /**
   * Opens the login page.
   * @returns Promise<void>
   */
  async clickLogin(): Promise<void> {
    await this.clickMyAccount();
    await this.loginLink.click();
  }

  /**
   * Logs out the current customer.
   * @returns Promise<void>
   */
  async clickLogout(): Promise<void> {
    await this.clickMyAccount();
    await this.logoutLink.click();
  }

  /**
   * Searches for a product.
   * @param productName - Product name to search
   * @returns Promise<void>
   */
  async searchProduct(productName: string): Promise<void> {
    await this.searchBox.fill(productName);
    await this.searchButton.click();
  }
}
