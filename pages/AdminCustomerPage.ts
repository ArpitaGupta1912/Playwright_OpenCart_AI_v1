import { Page, Locator } from '@playwright/test';

export class AdminCustomerPage {
  private readonly page: Page;

  // Locators
  private readonly emailFilter: Locator;
  private readonly filterButton: Locator;
  private readonly customerTable: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.emailFilter = page.getByRole('textbox', { name: 'E-Mail' });
    this.filterButton = page.getByRole('button', { name: 'Filter' });
    this.customerTable = page.locator('table');
  }

  /**
   * Opens the OpenCart customer list.
   * @returns Promise<void>
   */
  async open(appUrl: string): Promise<void> {
    const userToken = new URL(this.page.url()).searchParams.get('user_token');
    const baseUrl = appUrl.endsWith('/') ? appUrl : `${appUrl}/`;
    await this.page.goto(`${baseUrl}admin/index.php?route=customer/customer&user_token=${userToken}`);
  }

  /**
   * Searches for a customer by email.
   * @param email - Unique customer email
   * @returns Promise<void>
   */
  async searchByEmail(email: string): Promise<void> {
    await this.emailFilter.fill(email);
    await this.filterButton.click();
  }

  /**
   * Verifies customer values in the admin customer list.
   * @param firstName - Expected first name
   * @param lastName - Expected last name
   * @param email - Expected email
   * @returns Promise<boolean>
   */
  async verifyCustomer(firstName: string, lastName: string, email: string): Promise<boolean> {
    const customerRow = this.customerTable.getByRole('row').filter({ hasText: email });
    await customerRow.waitFor({ state: 'visible' });
    const rowText = await customerRow.innerText();
    return rowText.includes(firstName) && rowText.includes(lastName) && rowText.includes(email);
  }
}
