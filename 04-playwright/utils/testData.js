// Fake data only. A new user is generated for every test.
function newUser() {
  const unique = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  return {
    firstName: 'Test',
    lastName: 'User',
    address: '1 Example Street',
    city: 'Lagos',
    state: 'Lagos',
    zipCode: '100001',
    phone: '08000000000',
    ssn: '000-00-0000',
    username: `qa${unique}`,
    password: `Qa!${unique}`,
  };
}

module.exports = { newUser };
