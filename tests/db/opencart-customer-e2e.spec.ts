import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';

test('OpenCart customer UI, admin, and MySQL E2E @master @db @e2e', async ({
  homePage,
  registerPage,
  accountSuccessPage,
  myAccountPage,
  adminLoginPage,
  adminCustomerPage,
  page
}) => {
  const dbAppUrl = process.env.DB_WEB_APP_URL || 'http://localhost/opencart/upload/';
  const firstName = 'DB' + RandomDataUtil.getFirstName();
  const lastName = 'Test' + RandomDataUtil.getLastName();
  const email = `dbtest${Date.now()}@example.com`;
  const telephone = RandomDataUtil.getPhoneNumber();
  const password = 'DBTest123!';

  await test.step('1) Register customer through the frontend', async () => {
    await page.goto(dbAppUrl);
    await homePage.clickRegister();
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();

    await registerPage.completeRegistration(firstName, lastName, email, password, telephone);
    expect(await accountSuccessPage.isAccountCreated()).toBeTruthy();

    await accountSuccessPage.clickContinue();
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step('2) Verify customer in the Admin Portal', async () => {
    await adminLoginPage.open(dbAppUrl);
    await adminLoginPage.login(
      process.env.ADMIN_USERNAME || 'admin',
      process.env.ADMIN_PASSWORD || 'admin'
    );

    expect(await adminLoginPage.isDashboardVisible(), 'Admin credentials must authenticate').toBeTruthy();
    await adminCustomerPage.open(dbAppUrl);
    await adminCustomerPage.searchByEmail(email);
    expect(
      await adminCustomerPage.verifyCustomer(firstName, lastName, email),
      'Admin customer record must match registered values'
    ).toBeTruthy();
  });

  await test.step('3) Verify customer in MySQL', async () => {
    const [rows] = await executeQuery(
      'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
      [email]
    ) as [Array<{
      firstname: string;
      lastname: string;
      email: string;
      status: number;
      date_added: Date | string;
    }>, unknown];

    expect(rows, 'Exactly one matching customer row must exist').toHaveLength(1);
    expect(rows[0].firstname, 'Customer firstname').toBe(firstName);
    expect(rows[0].lastname, 'Customer lastname').toBe(lastName);
    expect(rows[0].email, 'Customer email').toBe(email);
    expect(rows[0].status, 'Customer status').toBe(1);
    expect(rows[0].date_added, 'Customer date_added').toBeTruthy();
  });
});
