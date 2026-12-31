class RegisterPage {
  constructor(page) {
    this.page = page;
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.successMessage = page.getByText('Your account was created successfully');
    this.logOutLink = page.getByRole('link', { name: 'Log Out' });
  }

  // ParaBank inputs have no <label>, so each one is found through its table row.
  field(label) {
    return this.page.getByRole('row', { name: label }).locator('input');
  }

  async register(user) {
    await this.page.goto('register.htm');
    const values = {
      'First Name:': user.firstName,
      'Last Name:': user.lastName,
      'Address:': user.address,
      'City:': user.city,
      'State:': user.state,
      'Zip Code:': user.zipCode,
      'Phone #:': user.phone,
      'SSN:': user.ssn,
      'Username:': user.username,
      'Password:': user.password,
      'Confirm:': user.password,
    };
    for (const [label, value] of Object.entries(values)) {
      await this.field(label).fill(value);
    }
    await this.registerButton.click();
  }
}

module.exports = { RegisterPage };
