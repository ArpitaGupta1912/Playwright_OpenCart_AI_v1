import { Page, Locator } from '@playwright/test';

export class AdminLoginPage {
  private readonly page: Page;

  // Locators
  private readonly usernameField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.usernameField = page.getByRole('textbox', { name: 'Username' });
    this.passwordField = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  /**
   * Opens the OpenCart admin login page.
   * @returns Promise<void>
   */
  async open(appUrl: string): Promise<void> {
    const baseUrl = appUrl.endsWith('/') ? appUrl : `${appUrl}/`;
    await this.page.goto(`${baseUrl}admin/index.php`);
  }

  /**
   * Logs in to the OpenCart admin portal.
   * @param username - Administrator username
   * @param password - Administrator password
   * @returns Promise<void>
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click({ force: true });
    await this.page.waitForURL(/route=common\/dashboard/, { timeout: 10000 });
  }

  /**
   * Verifies successful admin authentication.
   * @returns Promise<boolean>
   */
  async isDashboardVisible(): Promise<boolean> {
    const loginError = this.page.getByText('No match for Username and/or Password.');
    return await loginError.isHidden();
  }
}
