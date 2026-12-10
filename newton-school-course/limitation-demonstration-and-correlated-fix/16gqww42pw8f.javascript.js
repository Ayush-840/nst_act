-- select * from accounts;
-- select * from transactions;

select account_holder,branch,balance
from accounts a
where balance > (
    select avg(balance)
    from accounts a2
    where a.branch=a2.branch
    
)