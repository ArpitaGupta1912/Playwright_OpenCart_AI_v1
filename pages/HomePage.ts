import { Page, Locator } from '@playwright/test';

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly myAccountButton: Locator;
  private readonly myAccountLink: Locator;
  private readonly registerLink: Locator;
  private readonly loginLink: Locator;
  private readonly logoutLink: Locator;
  private readonly accountLogoutLink: Locator;
  private readonly loginForm: Locator;
  private readonly registerContinueLink: Locator;
  private readonly searchBox: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.myAccountButton = page.getByRole('button', { name: 'My Account' });
    this.myAccountLink = page.locator('#top').getByRole('link', { name: /My Account/ });
    this.registerLink = page.locator('#top').getByRole('link', { name: 'Register', exact: true });
    this.loginLink = page.locator('#top').getByRole('link', { name: 'Login', exact: true });
    this.logoutLink = page.locator('#top').getByRole('link', { name: 'Logout', exact: true });
    this.accountLogoutLink = page.getByRole('link', { name: 'Logout', exact: true });
    this.loginForm = page.locator('#form-login');
    this.registerContinueLink = page.locator('#content').getByRole('link', { name: 'Continue', exact: true });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button').filter({ hasText: /^$/ });
  }

  /**
   * Opens the My Account menu.
   * @returns Promise<void>
   */
  async clickMyAccount(): Promise<void> {
    if (await this.myAccountButton.isVisible()) {
      await this.myAccountButton.click();
      return;
    }

    await this.myAccountLink.click();
  }

  /**
   * Opens the registration page.
   * @returns Promise<void>
   */
  async clickRegister(): Promise<void> {
    await this.clickMyAccount();
    if (await this.registerLink.isVisible()) {
      await this.registerLink.click();
      return;
    }

    await this.registerContinueLink.click();
  }

  /**
   * Opens the login page.
   * @returns Promise<void>
   */
  async clickLogin(): Promise<void> {
    await this.clickMyAccount();
    if (await this.loginLink.isVisible()) {
      await this.loginLink.click();
      return;
    }

    if (!(await this.loginForm.isVisible())) {
      await this.page.getByRole('link', { name: 'Login', exact: true }).click();
    }
  }

  /**
   * Logs out the current customer.
   * @returns Promise<void>
   */
  async clickLogout(): Promise<void> {
    await this.clickMyAccount();
    if (await this.logoutLink.isVisible()) {
      await this.logoutLink.click();
      return;
    }

    await this.accountLogoutLink.click();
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
