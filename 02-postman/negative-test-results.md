# Section 2, Part B: Negative tests on POST /transfer

Run: Postman Collection Runner, 30 Dec 2026, 11:28 WAT. Fake accounts: source 40317 (Checking), destination 40761 (Savings).
Reproducibility: an earlier run at about 01:12 WAT on a different pair of accounts (14898 and 15231) gave the same statuses and balance changes.
Expected behaviour (HTTP 4xx, balances unchanged) is based on normal REST and banking practice. ParaBank does not document these rules.

| ID | Input | Expected | Actual | Source balance | Destination balance | Verdict |
|----|-------|----------|--------|----------------|---------------------|---------|
| N1 | amount=0 | 4xx, no change | 200, "Successfully transferred $0" | 415.50 → 415.50 | 100.00 → 100.00 | Fail: zero transfer accepted |
| N2 | amount=-10 | 4xx, no change | 200, "Successfully transferred $-10" | 415.50 → 425.50 | 100.00 → 90.00 | Fail: money moved in the reverse direction |
| N3 | amount=abc | 4xx, no change | 404, empty body | 425.50 → 425.50 | 90.00 → 90.00 | Pass: rejected; status and empty message are unhelpful |
| N4 | toAccountId=999999999 | 4xx, no change | 400, "Could not find account number 40317 and/or 999999999" | 425.50 → 425.50 | 90.00 → 90.00 | Pass |
| N5 | amount missing | 4xx, no change | 500, HTML page "An internal error has occurred and has been logged." | 425.50 → 425.50 | 90.00 → 90.00 | Fail: server error instead of validation |
| N6 | amount=525.5 (balance + 100) | 4xx, no change | 200, "Successfully transferred $525.5" | 425.50 → -100.00 | 90.00 → 615.50 | Fail: account overdrawn |

Note: a "Status is 200" check also ran on the negative requests, so the Runner shows extra failures for N3, N4 and N5. The verdicts above use the status and balances recorded for each request.
