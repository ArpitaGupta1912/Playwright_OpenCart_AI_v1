/**
 * Test Case: End-to-end shopping flow
 *
 * Tags: @master @sanity @regression @web @end-to-end
 *
 * Steps:
 * 1) Register a new customer
 * 2) Log out
 * 3) Log in with new credentials
 * 4) Search for MacBook
 * 5) Add one MacBook to the cart
 * 6) Validate cart product, quantity, and prices
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-end shopping flow @master @sanity @regression @web @end-to-end', async ({
  homePage,
  registerPage,
  accountSuccessPage,
  loginPage,
  myAccountPage,
  searchResultsPage,
  productPage,
  cartPage
}) => {
  const firstName = 'Playwright';
  const lastName = 'User';
  const email = `playwright${Date.now()}@example.com`;
  const telephone = RandomDataUtil.getPhoneNumber();
  const password = 'Playwright123!';
  const product = Helper.getProductDetails();
  let productPrice = '';

  await test.step('1) Register a new customer', async () => {
    await homePage.clickRegister();
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();

    await registerPage.completeRegistration(firstName, lastName, email, password, telephone);
    expect(await accountSuccessPage.isAccountCreated()).toBeTruthy();

    await accountSuccessPage.clickContinue();
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step('2) Log out', async () => {
    await homePage.clickLogout();
  });

  await test.step('3) Log in with the new credentials', async () => {
    await homePage.clickLogin();
    await loginPage.login(email, password);
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step('4) Search for and open MacBook', async () => {
    await homePage.searchProduct(product.productName);
    expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
    expect(await searchResultsPage.isProductVisible(product.productName)).toBeTruthy();

    await searchResultsPage.openProduct(product.productName);
    expect(await productPage.isProductPageExists(product.productName)).toBeTruthy();
    productPrice = await productPage.getPrice();
  });

  await test.step('5) Add MacBook to the cart', async () => {
    await productPage.addToCart(Number(product.productQuantity));
  });

  await test.step('6) Validate the shopping cart', async () => {
    await cartPage.openCart();
    expect(await cartPage.isCartPageExists()).toBeTruthy();
    expect(await cartPage.isProductInCart(product.productName)).toBeTruthy();
    expect(await cartPage.getQuantity(product.productName)).toBe(product.productQuantity);
    expect(await cartPage.verifyPrices(product.productName, productPrice, productPrice)).toBeTruthy();
  });
});
