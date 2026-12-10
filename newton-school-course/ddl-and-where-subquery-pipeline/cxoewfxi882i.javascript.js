-- select * from accounts;
-- select * from transactions;


select
account_id,
account_holder,
branch,
account_type,
account_status,
balance,
opened_date
from accounts
where account_id not in(
    select account_id from transactions
    where account_id is not NULL
)