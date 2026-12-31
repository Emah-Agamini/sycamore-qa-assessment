# Section 5: Security testing (ParaBank, own fake accounts only)

User A: John Smith. User B: Mary Okafor. ParaBank reset its demo data between tests, so account numbers differ: S1 used 20115 (A) and 19782 (B); S2 used 14454 (A) and 14121 (B).

| ID | Test | Steps | Expected | Actual | Risk |
|----|------|-------|----------|--------|------|
| S1 | View another user's account by changing the ID | Log in as User A. Open activity.htm?id=19782 (User B's account), then /services/bank/accounts/19782/transactions | Access denied; no data about User B shown | Web page showed B's account type, $100.00 balance and history; API returned B's transaction 19138 | High |
| S1b | Read account transactions without logging in | New Incognito window, no login. Open /services/bank/accounts/19782/transactions, then activity.htm?id=19782 | Both require authentication; no data returned | API returned B's transaction 19138 with no login. Web page prompted for sign-in and showed no data | High |
| S2 | Transfer money out of another user's account | Log in as User A through the API. Send once: POST /transfer?fromAccountId=14121 (B)&toAccountId=14454 (A)&amount=1. Check both balances | Rejected; both balances unchanged | 200 "Successfully transferred $1". B: $50.00 to $49.00. A: $50.00 to $51.00 | High |
| S3 | Send the same transfer twice in quick succession | Log in as User A. Click Send twice on the same POST /transfer ($10, 14454 to 14343, both owned by A). Compare balances | Repeat detected or blocked; only $10 moves | Second transfer not blocked. Source $51.00 to $31.00; destination $50.00 to $70.00 ($20 moved) | High |
| S4 | Unusual transfer amounts: zero, negative, text, more than the balance | POST /transfer with amount=0, -10, abc and balance + 100, between own accounts (Section 2 run, 30 Dec 11:28) | Each rejected with 4xx; balances unchanged | 0: accepted (200). -10: accepted and money moved in reverse (415.50 to 425.50; 100.00 to 90.00). abc: rejected (404). Over balance: accepted, source went to -100.00 | High |
| S6 | Error message leaking internal details | POST /transfer with the amount parameter missing (Section 2 run, 30 Dec 11:28) | 4xx with a clear message and no internal details | 500 with a generic HTML page, "An internal error has occurred and has been logged." No stack trace seen. Wrong status, but no leak observed | Low |
| S8 | Double-click the Transfer button | Log in as User A on the web. Transfer Funds: $1 from 14454 to 14343. Double-click Transfer once. Compare Accounts Overview before and after | One transfer of $1 | $2 moved: 14454 $31.00 to $29.00; 14343 $70.00 to $72.00. Confirmation showed a single $1.00 transfer | High |

Not tested in S4: very large values and many decimal places.
S5 (special characters and long text) and S7 (going offline after clicking Transfer) were not run.

Also observed: the login API response returns the customer's SSN, address and phone number, and the password is sent in the URL path (see login-exposes-pii.png).

## Checks I would run on any money-moving API

- Every request is authenticated, and the server confirms the caller owns the source account.
- Each transfer carries an idempotency key, so retries and double-clicks cannot debit twice.
- The server rejects zero, negative, non-numeric and over-balance amounts, and limits decimal places.
- Debit and credit happen in one database transaction, and concurrent requests cannot overdraw the account.
- Errors use correct status codes and reveal no internal details; transfers are logged for audit and reconciliation.
