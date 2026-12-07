import { Page, Locator } from '@playwright/test';

export class AccountSuccessPage {
  private readonly page: Page;

  // Locators
  private readonly successHeading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.successHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!' });
    this.continueLink = page.getByRole('link', { name: 'Continue' });
  }

  /**
   * Verifies that the account-created confirmation is displayed.
   * @returns Promise<boolean>
   */
  async isAccountCreated(): Promise<boolean> {
    return await this.successHeading.isVisible();
  }

  /**
   * Opens the authenticated account dashboard.
   * @returns Promise<void>
   */
  async clickContinue(): Promise<void> {
    await this.continueLink.click();
  }
}
