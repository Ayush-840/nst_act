select * from ACCOUNT_BALANCES


-- select
-- account_id,
-- balance_date,
-- lead(balance) over(
--     order by account_id
-- )as next_balance,
-- balance - lead(balance) over(
--     order by account_id
-- ) as balance_difference
-- from ACCOUNT_BALANCES