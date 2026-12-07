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
  async open(): Promise<void> {
    const userToken = new URL(this.page.url()).searchParams.get('user_token');
    await this.page.goto(`${process.env.WEB_APP_URL || 'http://localhost/opencart/upload/'}admin/index.php?route=customer/customer&user_token=${userToken}`);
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
    const tableText = await this.customerTable.innerText();
    return tableText.includes(firstName) && tableText.includes(lastName) && tableText.includes(email);
  }
}
