// ─── 1 ───


select 
account_holder,
branch,
balance
from accounts a1
where 
account_status = 'Active'
AND
EXISTS(
    select 1
    from transactions t
    where a1.account_id = t.account_id
    and t.txn_amount > (
        select avg(t2.txn_amount)
        from transactions t2
        where t2.account_id = a1.account_id
    )

)



// ─── 7 ───
 account_holder |  branch   |  balance  
----------------+-----------+-----------
 Amit Sharma    | Mumbai    |  45200.00
 Ravi Kumar     | Mumbai    | 310000.00
 Karan Patel    | Bangalore |  62000.00
(3 rows)