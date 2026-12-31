class LoginPage {
  constructor(page) {
    this.page = page;
    // No labels on the login panel, so the name attribute is used.
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.logInButton = page.getByRole('button', { name: 'Log In' });
    this.errorHeading = page.getByRole('heading', { name: 'Error!' });
  }

  async login(username, password) {
    await this.page.goto('index.htm');
    await this.username.fill(username);
    await this.password.fill(password);
    await this.logInButton.click();
  }
}

module.exports = { LoginPage };
