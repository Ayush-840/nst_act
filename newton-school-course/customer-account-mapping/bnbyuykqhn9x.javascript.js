// ─── 2 ───
 customer_name | account_type |  balance  
---------------+--------------+-----------
 Amit Sharma   | Savings      |  45200.00
 Amit Sharma   | Current      |  95000.00
 Priya Mehta   | Premium      | 310000.00
 Ravi Kumar    | Savings      |  62000.00
 Sneha Iyer    | Current      |   8900.00
(5 rows)



// ─── 4 ───
select
c.customer_name,
a.account_type,
a.balance
from customers c
join 
accounts a 
on a.customer_id = c.customer_id
order by
c.customer_name asc