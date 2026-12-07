import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.emailField = page.getByRole('textbox', { name: 'E-Mail Address' });
    this.passwordField = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  /**
   * Logs in with the supplied credentials.
   * @param email - Customer email
   * @param password - Customer password
   * @returns Promise<void>
   */
  async login(email: string, password: string): Promise<void> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.page.locator('#form-login').evaluate((form: HTMLFormElement) => form.requestSubmit());
    await this.page.waitForURL(/route=account\/account/, { timeout: 10000 });
  }
}
