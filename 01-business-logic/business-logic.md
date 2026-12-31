# Section 1: Transfer feature

## Test scenarios

### Group A: Transfer amounts and boundary values

| ID | Test scenario |
|----|---------------|
| TS-01 | Transfer exactly the minimum amount of ₦100. |
| TS-02 | Transfer ₦99, just below the minimum amount. |
| TS-03 | Transfer exactly ₦1,000,000 using an eligible Tier 3 wallet. |
| TS-04 | Transfer ₦1,000,001, exceeding the maximum per-transfer limit. |
| TS-05 | Attempt transfers with zero, negative or non-numeric amounts. |
| TS-06 | Attempt a transfer with excessive decimal precision, such as ₦100.001. |

### Group B: KYC tiers and daily transfer limits

| ID | Test scenario |
|----|---------------|
| TS-07 | Tier 1 user transfers exactly ₦50,000 with no previous daily transfers. |
| TS-08 | Tier 1 user attempts ₦10,001 after previously transferring ₦40,000 that day. |
| TS-09 | Tier 2 user reaches exactly ₦200,000 through multiple transfers. |
| TS-10 | Tier 3 user completes five ₦1,000,000 transfers within the same day. |
| TS-11 | Tier 3 user attempts another ₦100 transfer after reaching the ₦5,000,000 daily limit. |
| TS-12 | Initiate two simultaneous transfers that individually satisfy the remaining daily limit but collectively exceed it. |
| TS-13 | Attempt another transfer immediately before and after the daily limit resets. |

### Group C: Transfer fees and wallet balance

| ID | Test scenario |
|----|---------------|
| TS-14 | Transfer ₦4,999 and verify the ₦25 fee. |
| TS-15 | Transfer exactly ₦5,000 and verify the ₦25 fee. |
| TS-16 | Transfer ₦5,001 and verify the ₦50 fee. |
| TS-17 | Transfer ₦5,000 with a wallet balance of exactly ₦5,025, leaving a zero balance. |
| TS-18 | Transfer ₦5,001 with a wallet balance of ₦5,050, leaving insufficient funds for the full fee. |
| TS-19 | Attempt a transfer with a wallet balance equal to the transfer amount but insufficient to cover the fee. |
| TS-20 | Initiate concurrent transfers whose combined amounts and fees exceed the available wallet balance. |

### Group D: Transaction PIN and authorization

| ID | Test scenario |
|----|---------------|
| TS-21 | Confirm a beneficiary and authorize a transfer using the correct 4-digit PIN. |
| TS-22 | Attempt authorization using an empty, incomplete, excessive-length or non-numeric PIN. |
| TS-23 | Enter an incorrect PIN twice, followed by the correct PIN. |
| TS-24 | Enter an incorrect PIN three times and verify the 24-hour transfer lock. |
| TS-25 | Attempt a transfer with the correct PIN during the lock period, including after restarting the app. |
| TS-26 | Attempt a transfer immediately before and after the 24-hour lock expires. |

### Group E: Beneficiary validation

| ID | Test scenario |
|----|---------------|
| TS-27 | Attempt a transfer without confirming the beneficiary name. |
| TS-28 | Attempt a transfer to the user's own bank account. |
| TS-29 | Change the beneficiary account details after confirming the beneficiary name and before authorizing the transfer. |

### Group F: Network interruptions, timeouts and transaction recovery

| ID | Test scenario |
|----|---------------|
| TS-30 | Lose internet connectivity immediately after submitting an authorized transfer. |
| TS-31 | Simulate a bank timeout followed by successful transaction confirmation during a subsequent status check. |
| TS-32 | Simulate a bank timeout followed by a definitive failure and verify that the money is returned to the wallet. |
| TS-33 | Close and reopen the mobile app while a transfer is Pending and verify transaction status consistency. |

### Group G: Duplicate requests and transaction integrity

| ID | Test scenario |
|----|---------------|
| TS-34 | Double-tap the transfer confirmation button and verify that the wallet is debited only once. |
| TS-35 | Retry the same transfer request after a timeout when the original request was already processed successfully. |
| TS-36 | Retry a Pending transfer while a background status check simultaneously confirms the original transaction as successful. |

Note: TS-37 to TS-39, referred to in the assumptions below, are not in the tables above.

## **Top 3 Riskiest Scenarios**

The following scenarios are prioritized based on potential financial loss, likelihood of occurrence and difficulty of detection.

**TS-35 – Duplicate debit following a timeout and retry:** The bank successfully processes the original transfer, but a timeout causes the user to retry the request, resulting in a duplicate debit.

- **User:** Financial loss from being charged twice for a single intended transfer.
- **Business:** Financial reconciliation discrepancies, compensation costs, customer disputes and reputational damage.

**TS-20 – Concurrent transfers exceeding the available wallet balance:** Two simultaneous transfer requests independently pass balance validation, but their combined amounts and fees exceed the available wallet balance.

- **User:** Negative wallet balance, inaccurate transaction records and potential financial disputes.
- **Business:** Financial losses, ledger inconsistencies and potential exploitation of the wallet system.

**TS-32 – Failed Pending transfer without a refund:** A Pending transfer is subsequently confirmed as Failed, but the deducted funds are not returned to the sender's wallet.

- **User:** Loss of access to funds despite the beneficiary not receiving the money.
- **Business:** Outstanding financial liabilities, increased customer complaints, manual reconciliation and potential regulatory exposure.

### **Justification for risk prioritization**

| Scenario | Financial impact | Likelihood | Difficulty of detection |
| -------- | ---------------- | ---------- | ----------------------- |
| TS-35    | Critical         | High       | High                    |
| TS-20    | Critical         | Medium     | High                    |
| TS-32    | Critical         | Medium     | High                    |

These scenarios take priority because they directly compromise financial integrity. Unlike basic input validation failures, they may occur after a transfer has been authorized and may require backend transaction reconciliation to detect and resolve.

The likelihood and detection ratings are qualitative estimates, not measured production data.

## **Product Owner Questions**

| ID    | Category                   | Question                                                                                                                                       |
| ----- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| PO-01 | Daily limit                | Does the daily transfer limit apply only to the transfer amount, or does it include transaction fees?                                          |
| PO-02 | Daily limit                | Do Pending transfers count towards the user's daily transfer limit?                                                                            |
| PO-03 | Daily limit                | When a Pending transfer fails, is the consumed daily transfer limit automatically restored?                                                    |
| PO-04 | Daily limit                | Does the daily transfer limit reset at midnight or follow a rolling 24-hour period, and which time zone applies?                               |
| PO-05 | PIN validation             | Does entering the correct transaction PIN reset the previous incorrect PIN attempt count?                                                      |
| PO-06 | Duplicate prevention       | How does the system distinguish a duplicate request from two intentional, identical transfers, and how long is the duplicate detection window? |
| PO-07 | Refund                     | When a transfer fails, is the transaction fee refunded alongside the transfer amount?                                                          |
| PO-08 | Pending transactions       | What is the maximum duration a transfer can remain Pending before escalation or resolution?                                                    |
| PO-09 | Timeout                    | What is the bank response timeout threshold, and how frequently are Pending transactions rechecked?                                            |
| PO-10 | Amount validation          | Are transfers in kobo supported, and what is the maximum permitted decimal precision?                                                          |
| PO-11 | Wallet balance             | Are funds immediately deducted or temporarily reserved while a transfer is Pending?                                                            |
| PO-12 | Transaction reconciliation | What happens if the bank confirms a successful transfer after the transaction has already been marked Failed and refunded?                     |

## **Assumptions requiring clarification**

- Monetary values are assumed to support two decimal places (kobo) for boundary value testing.
- **TS-37:** The amount and fee being refunded exactly once assumes that transaction fees are refundable, subject to PO-07.
- **TS-38:** Releasing the daily limit consumed by a failed Pending transfer is proposed behavior, subject to PO-03.
- **TS-39:** Two independently authorized, intentional transfers should not be treated as duplicate requests.

These assumptions should not be presented as confirmed business requirements.

