const { expect } = require('@playwright/test');

class AccountsPage {
  constructor(page) {
    this.page = page;
    this.accountType = page.locator('#type'); // dropdown has no label
    this.fundingAccount = page.locator('#fromAccountId');
    this.openButton = page.getByRole('button', { name: 'Open New Account' });
    this.openedMessage = page.getByText('Congratulations, your account is now open.');
    this.newAccountId = page.locator('#newAccountId');
  }

  row(accountId) {
    return this.page
      .getByRole('row')
      .filter({ has: this.page.getByRole('link', { name: accountId, exact: true }) });
  }

  balance(accountId) {
    return this.row(accountId).getByRole('cell').nth(1);
  }

  async goToOverview() {
    await this.page.goto('overview.htm');
  }

  async firstAccountId() {
    await this.goToOverview();
    const link = this.page.locator('#accountTable tbody tr').getByRole('link').first();
    await expect(link).toHaveText(/^\d+$/);
    return link.innerText();
  }

  async readBalance(accountId) {
    const cell = this.balance(accountId);
    await expect(cell).toHaveText(/\$\d/);
    return Number((await cell.innerText()).replace(/[$,]/g, ''));
  }

  async openSavings() {
    await this.page.goto('openaccount.htm');
    await this.accountType.selectOption({ label: 'SAVINGS' });
    // The funding accounts load after the page does.
    await expect(this.fundingAccount.locator('option')).not.toHaveCount(0);
    await this.openButton.click();
    await expect(this.newAccountId).toHaveText(/^\d+$/);
    return this.newAccountId.innerText();
  }
}

module.exports = { AccountsPage };
