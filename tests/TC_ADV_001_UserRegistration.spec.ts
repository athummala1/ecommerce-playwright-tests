import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { RegistrationPage } from '../src/pages/RegistrationPage';
import { AccountPage } from '../src/pages/AccountPage';
import { TestData } from '../src/utils/TestData';
import { Logger } from '../src/utils/Logger';

test.describe('TC_ADV_001: Advanced User Registration & Account Management', () => {
  let homePage: HomePage;
  let registrationPage: RegistrationPage;
  let accountPage: AccountPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    registrationPage = new RegistrationPage(page);
    accountPage = new AccountPage(page);
  });

  test('Step 1: Navigate to Registration Page', async ({ page }) => {
  Logger.info('Starting Test: Navigate to Registration Page');
  Logger.info('Opening home page');
  await homePage.open();
  Logger.info('Clicking register link');
  await homePage.clickRegisterLink();
  Logger.info('Checking if registration form is displayed');

  const isFormDisplayed = await registrationPage.isFormDisplayed();
  expect(isFormDisplayed).toBeTruthy();
  Logger.info('Registration form is displayed successfully');
  });

  test('Step 2: Test Form Validation with Invalid Data', async ({ page }) => {
    Logger.info('Starting Test: Form Validation with Invalid Data');
    Logger.info('Opening home page');
    await homePage.open();
    Logger.info('Clicking register link');
    await homePage.clickRegisterLink();
    Logger.info('Filling registration form with invalid data');
    await registrationPage.fillRegistrationForm({
      firstName: '',
      lastName: TestData.VALID_USER.lastName,
      email: TestData.INVALID_USER.email,
      telephone: TestData.INVALID_USER.telephone,
      password: TestData.INVALID_USER.password,
      confirmPassword: 'DifferentPassword123!',
    });
    Logger.info('Agreeing to privacy policy');
    await registrationPage.agreeToPrivacyPolicy();
    Logger.info('Clicking continue');
    await registrationPage.clickContinue();
    Logger.info('Waiting for validation errors');
    await page.waitForTimeout(1000);
    const errorMessages = await registrationPage.getErrorMessages();
    expect(errorMessages.length).toBeGreaterThan(0);
    Logger.info(`Validation errors displayed: ${errorMessages.length} errors found`);
  });

  test('Step 3: Test Successful Registration', async ({ page }) => {
    Logger.info('Starting Test: Successful User Registration');
    const uniqueEmail = TestData.generateUniqueEmail();
    Logger.info('Opening home page');
    await homePage.open();
    Logger.info('Clicking register link');
    await homePage.clickRegisterLink();
    Logger.info('Filling registration form with valid data');
    await registrationPage.fillRegistrationForm({
      firstName: TestData.VALID_USER.firstName,
      lastName: TestData.VALID_USER.lastName,
      email: uniqueEmail,
      telephone: TestData.VALID_USER.telephone,
      password: TestData.VALID_USER.password,
      confirmPassword: TestData.VALID_USER.password,
    });
    Logger.info('Agreeing to privacy policy');
    await registrationPage.agreeToPrivacyPolicy();
    Logger.info('Clicking continue');
    await registrationPage.clickContinue();
    Logger.info('Waiting for success message');
    await page.waitForTimeout(2000);
    const isSuccess = await registrationPage.isSuccessMessageDisplayed();
    expect(isSuccess).toBeTruthy();
    Logger.info(`User registered successfully with email: ${uniqueEmail}`);
  });

  test('Step 4: Verify Account Dashboard Access', async ({ page }) => {
    Logger.info('Starting Test: Account Dashboard Access');
    Logger.info('Registering a new user');
    const uniqueEmail = TestData.generateUniqueEmail();
    Logger.info('Opening home page');
    await homePage.open();
    Logger.info('Clicking register link');
    await homePage.clickRegisterLink();
    Logger.info('Filling registration form with valid data');
    await registrationPage.fillRegistrationForm({
      firstName: TestData.VALID_USER.firstName,
      lastName: TestData.VALID_USER.lastName,
      email: uniqueEmail,
      telephone: TestData.VALID_USER.telephone,
      password: TestData.VALID_USER.password,
      confirmPassword: TestData.VALID_USER.password,
    });
    Logger.info('Agreeing to privacy policy');
    await registrationPage.agreeToPrivacyPolicy();
    Logger.info('Clicking continue');
    await registrationPage.clickContinue();
    Logger.info('Waiting for registration to complete');
    await page.waitForTimeout(2000);
    Logger.info('Navigating to account dashboard');
    await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/account');
    Logger.info('Checking if user is logged in');
    const isLoggedIn = await accountPage.isLoggedIn();
    expect(isLoggedIn).toBeTruthy();
    Logger.info('Checking if all menu items are visible');
    const allMenusVisible = await accountPage.isAllMenuItemsVisible();
    expect(allMenusVisible).toBeTruthy();
    Logger.info('Account dashboard accessible with all menu items');
  });

  test('Step 5: Registration with Existing Email Fails', async ({ page }) => {
    Logger.info('Starting Test: Registration with Existing Email');
    const existingEmail = TestData.VALID_USER.email;
    Logger.info('Opening home page');
    await homePage.open();
    Logger.info('Clicking register link');
    await homePage.clickRegisterLink();
    Logger.info('Filling registration form with existing email');
    await registrationPage.fillRegistrationForm({
      firstName: TestData.VALID_USER.firstName,
      lastName: TestData.VALID_USER.lastName,
      email: existingEmail,
      telephone: TestData.VALID_USER.telephone,
      password: TestData.VALID_USER.password,
      confirmPassword: TestData.VALID_USER.password,
    });
    Logger.info('Agreeing to privacy policy');
    await registrationPage.agreeToPrivacyPolicy();
    Logger.info('Clicking continue');
    await registrationPage.clickContinue();
    Logger.info('Waiting for error message');
    await page.waitForTimeout(1000);
    const error = await page.isVisible('.alert-danger');
    expect(error).toBeTruthy();
    Logger.info('Duplicate email registration blocked as expected');
});


    

  test('Step 7: Test Session Management and Logout', async ({ page }) => {
    Logger.info('Starting Test: Session Management and Logout');
    Logger.info('Registering and logging in a new user');
    const uniqueEmail = TestData.generateUniqueEmail();
    Logger.info('Opening home page');
    await homePage.open();
    Logger.info('Clicking register link');
    await homePage.clickRegisterLink();
    Logger.info('Filling registration form with valid data');
    await registrationPage.fillRegistrationForm({
      firstName: TestData.VALID_USER.firstName,
      lastName: TestData.VALID_USER.lastName,
      email: uniqueEmail,
      telephone: TestData.VALID_USER.telephone,
      password: TestData.VALID_USER.password,
      confirmPassword: TestData.VALID_USER.password,
    });
    Logger.info('Agreeing to privacy policy');
    await registrationPage.agreeToPrivacyPolicy();
    Logger.info('Clicking continue');
    await registrationPage.clickContinue();
    Logger.info('Waiting for registration to complete');
    await page.waitForTimeout(2000);
    Logger.info('Navigating to account dashboard');
    await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/account');
    Logger.info('Logging out');
    await accountPage.logout();
    Logger.info('Waiting for logout to complete');
    await page.waitForTimeout(1000);
    Logger.info('Verifying logout by checking URL');
    const currentUrl = await page.url();
    expect(currentUrl).toContain('logout');
    Logger.info('User logged out successfully');
  });
});