const { test, expect } = require('../fixtures/test');
const { newUser } = require('../utils/testData');

const AMOUNT = 10;
const money = (value) => `$${value.toFixed(2)}`;

test('registers a unique user', async ({ page, registerPage }) => {
  const user = newUser();
  await registerPage.register(user);

  await expect(page.getByRole('heading', { name: `Welcome ${user.username}` })).toBeVisible();
  await expect(registerPage.successMessage).toBeVisible();
});

test('rejects a wrong password with an error', async ({ user, registerPage, loginPage }) => {
  await registerPage.logOutLink.click();
  await loginPage.login(user.username, `${user.password}-wrong`);

  await expect(loginPage.errorHeading, 'Wrong password should show an error').toBeVisible();
  await expect(registerPage.logOutLink, 'Wrong password must not log the user in').toHaveCount(0);

  // Control: the correct password works, so the error is not a general login failure.
  await loginPage.login(user.username, user.password);
  await expect(registerPage.logOutLink, 'Correct password should log in').toBeVisible();
});

test('opens a Savings account and lists it in Accounts Overview', async ({ user, accountsPage }) => {
  const savingsId = await accountsPage.openSavings();
  await expect(accountsPage.openedMessage).toBeVisible();

  await accountsPage.goToOverview();
  await expect(accountsPage.row(savingsId), `Account ${savingsId} should be listed`).toBeVisible();
});

test('transfers between own accounts and updates both balances', async ({
  page, user, accountsPage, transferPage,
}) => {
  const checkingId = await accountsPage.firstAccountId();
  const savingsId = await accountsPage.openSavings();

  await accountsPage.goToOverview();
  const checkingBefore = await accountsPage.readBalance(checkingId);
  const savingsBefore = await accountsPage.readBalance(savingsId);

  await transferPage.transfer(AMOUNT, checkingId, savingsId);
  await expect(transferPage.completeHeading).toBeVisible();
  await expect(page.getByText(
    `${money(AMOUNT)} has been transferred from account #${checkingId} to account #${savingsId}.`,
  )).toBeVisible();

  await accountsPage.goToOverview();
  await expect(accountsPage.balance(checkingId), 'Source debited by the amount')
    .toHaveText(money(checkingBefore - AMOUNT));
  await expect(accountsPage.balance(savingsId), 'Destination credited by the amount')
    .toHaveText(money(savingsBefore + AMOUNT));
});
