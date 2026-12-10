import { Page, Locator } from '@playwright/test';

export class MyAccountPage {
  private readonly page: Page;

  // Locators
  private readonly accountHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.accountHeading = page.locator('#content').getByRole('heading', { name: 'My Account', exact: true });
  }

  /**
   * Verifies that the authenticated account dashboard is displayed.
   * @returns Promise<boolean>
   */
  async isMyAccountPageExists(): Promise<boolean> {
    await this.accountHeading.waitFor({ state: 'visible', timeout: 10000 });
    return true;
  }
}
