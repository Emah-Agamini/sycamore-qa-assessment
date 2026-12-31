# Section 8 – SQL Findings

## Check 1 – Wallet balance reconciliation

- **Account 1002:** The stored balance of ₦52,900 is ₦2,025 above the calculated ledger balance of ₦50,875; I would trace the duplicate debit under TRF-0004 and escalate for reconciliation before any correction.
- **Account 1003:** The stored balance of ₦101,950 is ₦1,000 above the calculated ledger balance of ₦100,950; I would investigate the unmatched debit under TRF-0099 and reconcile the account against verified transaction records.

## Check 2 – Debit and credit completeness

- **TRF-0003:** The reference has one debit and no corresponding credit; I would confirm the transfer status and settlement records to determine whether the credit is missing or the transfer is legitimately Pending.
- **TRF-0004:** The reference has two debits and only one credit, indicating an unbalanced transfer; I would investigate the processing history and reconcile the extra debit against the intended transfer.

## Check 3 – Duplicate debits

- **TRF-0004 (Account 1002):** Two debits total ₦4,050, suggesting a duplicate charge of ₦2,025 if both entries are equal; I would verify the original transfer amount, fees and request identifiers before arranging an approved reversal and investigating duplicate-prevention controls.

## Check 4 – Orphan ledger transactions

- **TRF-0099 (Transaction 15, Account 1003):** A successful ₦1,000 debit has no matching transfer record; I would trace its origin through request and settlement logs and escalate the orphan entry for reconciliation.

## Check 5 – Failed transfers with unreversed debits

- **TRF-0005 (Account 1001):** A Failed transfer has an unreversed debit of ₦8,050 even though account 1001 is absent from the balance mismatch results, suggesting that its stored balance may agree with an incorrect ledger; I would verify the refund history and reconcile the debit, including any refundable fee, through an approved reversal.

## Check 6 – KYC daily transfer limit violations

- **Customer 102 (Tunde Bello):** The Tier 1 customer transferred ₦60,000 on 7 October 2026, exceeding the ₦50,000 daily limit by ₦10,000; I would investigate cumulative limit enforcement and escalate the violation for remediation.
