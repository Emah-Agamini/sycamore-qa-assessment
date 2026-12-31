const base = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { LoginPage } = require('../pages/LoginPage');
const { AccountsPage } = require('../pages/AccountsPage');
const { TransferPage } = require('../pages/TransferPage');
const { newUser } = require('../utils/testData');

const test = base.test.extend({
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  accountsPage: async ({ page }, use) => use(new AccountsPage(page)),
  transferPage: async ({ page }, use) => use(new TransferPage(page)),
  // A freshly registered, logged-in user.
  user: async ({ registerPage }, use) => {
    const user = newUser();
    await registerPage.register(user);
    await base.expect(registerPage.successMessage).toBeVisible();
    await use(user);
  },
});

module.exports = { test, expect: base.expect };
