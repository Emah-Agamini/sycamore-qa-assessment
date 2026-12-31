const { expect } = require('@playwright/test');

class TransferPage {
  constructor(page) {
    this.page = page;
    this.amount = page.locator('#amount'); // no labels on this form
    this.from = page.locator('#fromAccountId');
    this.to = page.locator('#toAccountId');
    this.transferButton = page.getByRole('button', { name: 'Transfer' });
    this.completeHeading = page.getByRole('heading', { name: 'Transfer Complete!' });
  }

  async transfer(amount, fromId, toId) {
    await this.page.goto('transfer.htm');
    // Wait for both account lists to load before choosing.
    await expect(this.from.locator(`option[value="${fromId}"]`)).toHaveCount(1);
    await expect(this.to.locator(`option[value="${toId}"]`)).toHaveCount(1);
    await this.amount.fill(String(amount));
    await this.from.selectOption(fromId);
    await this.to.selectOption(toId);
    await this.transferButton.click();
  }
}

module.exports = { TransferPage };
