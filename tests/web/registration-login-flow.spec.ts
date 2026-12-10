/**
 * Test Case: Customer registration and valid login
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Register a unique customer and verify account creation
 * 2) Register a unique customer, log out, and verify valid login
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Customer registration flow @master @sanity @regression @web', async ({
  homePage,
  registerPage,
  accountSuccessPage,
  myAccountPage
}) => {
  const firstName = RandomDataUtil.getFirstName();
  const lastName = RandomDataUtil.getLastName();
  const email = `registration${Date.now()}-${RandomDataUtil.getUsername()}@example.com`;
  const telephone = RandomDataUtil.getPhoneNumber();
  const password = `${RandomDataUtil.getPassword(12)}A1!`;

  await test.step('1) Open the registration page', async () => {
    await homePage.clickRegister();
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();
  });

  await test.step('2) Register a unique customer', async () => {
    await registerPage.completeRegistration(firstName, lastName, email, password, telephone);
    expect(await accountSuccessPage.isAccountCreated()).toBeTruthy();
  });

  await test.step('3) Verify the new account is available', async () => {
    await accountSuccessPage.clickContinue();
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  console.log('✅ Customer registration completed successfully.');
});

test('Valid customer login flow @master @sanity @regression @web', async ({
  homePage,
  registerPage,
  accountSuccessPage,
  loginPage,
  myAccountPage
}) => {
  const firstName = RandomDataUtil.getFirstName();
  const lastName = RandomDataUtil.getLastName();
  const email = `login${Date.now()}-${RandomDataUtil.getUsername()}@example.com`;
  const telephone = RandomDataUtil.getPhoneNumber();
  const password = `${RandomDataUtil.getPassword(12)}A1!`;

  await test.step('1) Create a unique customer for login', async () => {
    await homePage.clickRegister();
    await registerPage.completeRegistration(firstName, lastName, email, password, telephone);
    expect(await accountSuccessPage.isAccountCreated()).toBeTruthy();
    await accountSuccessPage.clickContinue();
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step('2) Log out of the new account', async () => {
    await homePage.clickLogout();
  });

  await test.step('3) Log in with the created credentials', async () => {
    await homePage.clickLogin();
    await loginPage.login(email, password);
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  console.log('✅ Valid customer login completed successfully.');
});
