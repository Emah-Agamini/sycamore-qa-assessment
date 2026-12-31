# Section 4: Web automation (Playwright, JavaScript)

Target: https://parabank.parasoft.com/parabank/ (Chromium)

## Run

```
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```

## Structure

- `pages/`: page objects
- `fixtures/test.js`: page object fixtures and a fresh logged-in user
- `utils/testData.js`: generated fake data
- `tests/parabank.spec.js`: four independent tests

## Notes

- Each test uses its own new user. There are no hard waits.
- ParaBank forms have few labels, so some locators use a table row, name or id.
- ParaBank is a shared demo and may reset or be slow.

## Finding

On 30 December a wrong password was rejected, but ParaBank showed "An internal error has occurred and has been logged." instead of a credentials message. The test checks that an error appears and access is refused, not the wording.
