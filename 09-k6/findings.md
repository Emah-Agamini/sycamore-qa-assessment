# Section 9: Performance testing (k6)

## Status: script written, load test not executed

On 29 December, `https://test-api.k6.io` returned a 302 redirect to `https://quickpizza.grafana.com/`. Daniel Anyaegbu replied on 30 December that I should proceed and submit the redirection blocker. I did not load test any other site.

The endpoint paths and response fields in `load-test.js` are from the former test API and could not be verified against the live target.

Evidence:

- `redirect-evidence.txt`: response headers showing the 302, captured 30 December.
- `k6-inspect.txt`: `k6 inspect` output showing the script's stages and thresholds. It sends no requests and is not a load test result.

## Results

There is no console output from a load run, so p95 response time, error rate and requests per second were **not measured**.

## How I would read the results

p95 is the time within which 95% of requests finished, and it must be under 800 ms. The error rate is the share of failed requests and must be under 1%. Requests per second shows throughput, which I would read together with p95 and errors, because high throughput with many failures is not success.

## How I would load test a money transfer

I would use an isolated test environment with seeded fake accounts, and agreed targets based on expected peak traffic. The mix would include normal transfers, concurrent transfers from the same wallet, retries with the same idempotency key and a slow or failing bank stub. Besides p95 and error rate, I would reconcile balances and the ledger afterwards: no money created or lost, no duplicate debits and no negative balances. I would raise load in steps and add a soak test.
