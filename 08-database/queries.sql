-- 1. Stored balance differs from SUCCESS ledger balance
SELECT a.account_id, a.balance AS stored,
  ROUND(COALESCE(SUM(CASE t.txn_type WHEN 'CREDIT' THEN t.amount
                                     ELSE -t.amount END), 0), 2) AS calculated,
  ROUND(a.balance - COALESCE(SUM(CASE t.txn_type WHEN 'CREDIT' THEN t.amount
                                     ELSE -t.amount END), 0), 2) AS difference
FROM accounts a
LEFT JOIN transactions t
  ON t.account_id = a.account_id AND t.status = 'SUCCESS'
GROUP BY a.account_id, a.balance
HAVING difference <> 0;

-- 2. SUCCESS transfers without exactly one DEBIT and one CREDIT
SELECT tr.reference,
  SUM(CASE WHEN t.txn_type = 'DEBIT'  THEN 1 ELSE 0 END) AS debits,
  SUM(CASE WHEN t.txn_type = 'CREDIT' THEN 1 ELSE 0 END) AS credits
FROM transfers tr
LEFT JOIN transactions t ON t.reference = tr.reference
WHERE tr.status = 'SUCCESS'
GROUP BY tr.transfer_id, tr.reference
HAVING debits <> 1 OR credits <> 1;

-- 3. References debited more than once on the same account
SELECT reference, account_id, COUNT(*) AS debit_count, SUM(amount) AS total_debited
FROM transactions
WHERE txn_type = 'DEBIT' AND status = 'SUCCESS'
GROUP BY reference, account_id
HAVING COUNT(*) > 1;

-- 4. Transactions with no matching transfer (FND- funding excluded)
SELECT t.*
FROM transactions t
WHERE t.reference NOT LIKE 'FND-%'
  AND NOT EXISTS (SELECT 1 FROM transfers tr WHERE tr.reference = t.reference);

-- 5. FAILED transfers that still have a SUCCESS debit
SELECT tr.reference, tr.status AS transfer_status, t.account_id, t.amount AS debited
FROM transfers tr
JOIN transactions t ON t.reference = tr.reference
WHERE tr.status = 'FAILED' AND t.txn_type = 'DEBIT' AND t.status = 'SUCCESS';

-- 6. Customers over their daily KYC limit (amount only, fees excluded)
SELECT c.customer_id, c.full_name, c.kyc_tier,
  date(tr.created_at) AS transfer_date,
  SUM(tr.amount) AS total_sent,
  CASE c.kyc_tier WHEN 1 THEN 50000 WHEN 2 THEN 200000 WHEN 3 THEN 5000000 END AS daily_limit
FROM transfers tr
JOIN accounts a ON a.account_id = tr.from_account_id
JOIN customers c ON c.customer_id = a.customer_id
WHERE tr.status = 'SUCCESS'
GROUP BY c.customer_id, c.full_name, c.kyc_tier, date(tr.created_at)
HAVING total_sent > daily_limit;