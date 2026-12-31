# Sycamore NG: Mid-Level QA Engineer Take-Home

Submitted by: Emmanuel

## Status

| Section | Folder | Status |
|---|---|---|
| 1. Business logic | `01-business-logic` | Completed |
| 2. API testing (Postman) | `02-postman` | Completed |
| 3. Mobile automation (Appium) | `03-appium` | Completed, 3 of 3 tests passed |
| 4. Web automation (Playwright) | `04-playwright` | Completed, 4 of 4 tests passed |
| 5. Security testing | `05-security` | Completed |
| 6. Bug reports | `06-bug-reports` | Completed |
| 7. Test cases | `07-test-cases` | Completed (written, not executed) |
| 8. SQL | `08-database` | Completed |
| 9. Performance (k6) | `09-k6` | Script written; load test not executed |

Appium test run video: https://drive.google.com/drive/folders/1e56CR2RzKgDWeVehwj4GtSpPKZ9AWudk

## Time

I exceeded the 3-hour limit. Daniel Anyaegbu replied on 30 December that I could add and document extra time.

These times are **estimated from the timestamps of my AI assistant chat** (WAT). My timer (`time-tracker.png`) was not running for all my work, so the two differ. Installation and downloads are excluded where identifiable. Short breaks may be included.

| Date | From | To | Minutes | |
|---|---|---|---|---|
| 29 Dec | 19:51 | 21:22 | 91 | Original time |
| 30 Dec | 00:06 | 01:12 | 66 | Original time |
| 30 Dec | 11:30 | 11:58 | 28 | Original time |
| 30 Dec | 19:02 | 19:24 | 22 | Extra time |
| 30 Dec | 21:12 | 23:22 | 130 | Extra time |
| 31 Dec | 00:45 | 01:47 | 62 | Extra time |
| **Total to 01:47, 31 Dec** | | | **399 (6 h 39 min)** | |

Final packaging on the morning of 31 December (from about 09:21) is additional. Some setup time between the listed sessions may also be missing.

Approximate time per section:

| Section | Minutes |
|---|---|
| 1, 7 and the start of 8 | 91 |
| The rest of 8, and 2 | 104 |
| 5 | 82 |
| 4 | 33 |
| 6 | 15 |
| 9 | 12 |
| 3 | at least 12 |
| Packaging (to 01:47) | 50 |

## How to run

### Section 2: Postman

1. Import the collection and environment from `02-postman` and select the `ParaBank` environment.
2. ParaBank is a shared demo and resets its data. If login or accounts fail, register the user again with the username and password in the environment, then open a Savings account.
3. Send `01 Login`, then run the `Happy Path` folder in the Collection Runner.
4. Run the `Negative` folder.

The saved Happy Path run passed 25 of 25 tests. In the Negative run, N3 and N4 passed and N1, N2, N5 and N6 failed (see `negative-test-results.md`). After that run I moved the status and response time checks to `Happy Path`, so a new Negative run shows fewer tests than the screenshot.

### Section 3: Appium

See `03-appium/README.md`.

### Section 4: Playwright

See `04-playwright/README.md`.

### Section 8: SQL

From `08-database`, with SQLite installed (delete `wallet.db` first if it exists):

```
sqlite3 wallet.db ".read setup.sql"
sqlite3 -header -column wallet.db ".read queries.sql"
```

### Section 9: k6

Not executed. `https://test-api.k6.io` returned a 302 redirect to `https://quickpizza.grafana.com/`, and Daniel replied that I should submit the blocker. I did not load test another site. See `09-k6/findings.md`.

### Sections 1, 5, 6 and 7

Documents only, in their folders.

## Assumptions

- Kobo amounts are supported, so boundary tests use two decimal places.
- ParaBank does not document its transfer rules. Expected results assume that negative, zero and over-balance transfers should be rejected.
- Section 1 lists further assumptions.

## What I would do next

1. Security tests not yet run: special characters and long text, and going offline after clicking Transfer.
2. Test very large amounts and many decimal places.
3. Add more negative and checkout cases to the automated suites and run them in CI.
4. Run the k6 test once a target is approved.

## AI assistance

I used an AI assistant (Claude) heavily. It planned and guided the work, drafted the Playwright, Appium and k6 code, the README and findings files, the security table and the bug reports, and helped with the SQL and document formatting. I ran the tests and queries on my own machine and collected the evidence.
