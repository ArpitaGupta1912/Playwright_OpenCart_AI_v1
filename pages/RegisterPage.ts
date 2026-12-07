import { Page, Locator } from '@playwright/test';

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly privacyPolicyCheckbox: Locator;
  private readonly continueButton: Locator;
  private readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.firstNameField = page.getByRole('textbox', { name: '* First Name' });
    this.lastNameField = page.getByRole('textbox', { name: '* Last Name' });
    this.emailField = page.getByRole('textbox', { name: '* E-Mail' });
    this.passwordField = page.getByRole('textbox', { name: '* Password' });
    this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.pageHeading = page.getByRole('heading', { name: 'Register Account' });
  }

  /**
   * Verifies that the registration page is displayed.
   * @returns Promise<boolean>
   */
  async isRegisterPageExists(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }

  /**
   * Completes customer registration.
   * @param firstName - First name
   * @param lastName - Last name
   * @param email - Email address
   * @param password - Password
   * @returns Promise<void>
   */
  async completeRegistration(firstName: string, lastName: string, email: string, password: string): Promise<void> {
    await this.firstNameField.fill(firstName);
    await this.lastNameField.fill(lastName);
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.privacyPolicyCheckbox.check();
    await this.page.locator('#form-register').evaluate((form: HTMLFormElement) => form.requestSubmit());
    await this.page.waitForURL(/route=account\/success/, { timeout: 10000 });
  }
}
