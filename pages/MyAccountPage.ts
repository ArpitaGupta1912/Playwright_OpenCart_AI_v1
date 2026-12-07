import { Page, Locator } from '@playwright/test';

export class MyAccountPage {
  private readonly page: Page;

  // Locators
  private readonly accountHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.accountHeading = page.getByRole('heading', { name: 'My Account', level: 1, exact: true });
  }

  /**
   * Verifies that the authenticated account dashboard is displayed.
   * @returns Promise<boolean>
   */
  async isMyAccountPageExists(): Promise<boolean> {
    return await this.accountHeading.isVisible();
  }
}
