import { Page, Locator } from '@playwright/test';

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly telephoneField: Locator;
  private readonly passwordField: Locator;
  private readonly passwordConfirmField: Locator;
  private readonly privacyPolicyCheckbox: Locator;
  private readonly continueButton: Locator;
  private readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.firstNameField = page.getByRole('textbox', { name: '* First Name' });
    this.lastNameField = page.getByRole('textbox', { name: '* Last Name' });
    this.emailField = page.getByRole('textbox', { name: '* E-Mail' });
    this.telephoneField = page.getByRole('textbox', { name: '* Telephone' });
    this.passwordField = page.getByRole('textbox', { name: '* Password', exact: true });
    this.passwordConfirmField = page.getByRole('textbox', { name: '* Password Confirm', exact: true });
    this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.pageHeading = page.getByRole('heading', { name: 'Register Account' });
  }

  /**
   * Verifies that the registration page is displayed.
   * @returns Promise<boolean>
   */
  async isRegisterPageExists(): Promise<boolean> {
    await this.pageHeading.waitFor({ state: 'visible', timeout: 10000 });
    return true;
  }

  /**
   * Completes customer registration.
   * @param firstName - First name
   * @param lastName - Last name
   * @param email - Email address
   * @param password - Password
   * @returns Promise<void>
   */
  async completeRegistration(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    telephone: string
  ): Promise<void> {
    await this.firstNameField.fill(firstName);
    await this.lastNameField.fill(lastName);
    await this.emailField.fill(email);
    if (await this.telephoneField.isVisible()) {
      await this.telephoneField.fill(telephone);
    }
    await this.passwordField.fill(password);
    if (await this.passwordConfirmField.isVisible()) {
      await this.passwordConfirmField.fill(password);
    }
    await this.privacyPolicyCheckbox.check();
    await this.continueButton.click();
    await this.page.waitForURL(/route=account\/success/, { timeout: 10000 });
  }
}
