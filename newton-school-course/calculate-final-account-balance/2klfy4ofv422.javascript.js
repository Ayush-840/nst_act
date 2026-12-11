-- select * from transactions;

SELECT
    account_id,
    ROUND(
        SUM(
            CASE
                WHEN transaction_type = 'Deposit' THEN amount
                WHEN transaction_type = 'Withdrawal' THEN -amount
                ELSE 0
            END
        ),
        2
    ) AS final_balance
FROM transactions
GROUP BY account_id
ORDER BY account_id ASC;

-- select
-- account_id,
-- round((select sum(amount) from transactions t2 where
-- t.account_id = t2.account_id AND
-- t2.transaction_type ='Deposit'
-- group by t2.account_id
-- ) 
-- -
-- (select sum(amount) from transactions t3 where
-- t.account_id = t3.account_id AND
-- t3.transaction_type ='Withdrawal'
-- group by t3.account_id
-- ),2)as final_balance

-- from transactions t
-- group by t.account_id
-- order by account_id asc


-- select
-- account_id,
-- count(
--     case 
--     when transaction_type = 'Deposit' then 
--     end
-- )
-- from transactions
-- order by account_id asc;