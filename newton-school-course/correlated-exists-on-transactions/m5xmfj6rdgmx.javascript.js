select * from accounts;
select * from transactions;

-- select 
-- account_holder,
-- branch,
-- balance
-- from accounts a1
-- where 

-- EXISTS(
--     select avg(txn_amount) from transactions t
--     where 
--     a1.balance > avg(txn_amount) and 
--     a1.account_id = t.account_id
-- )