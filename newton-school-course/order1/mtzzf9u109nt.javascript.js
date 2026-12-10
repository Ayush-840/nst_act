// ─── 1 ───
select
cust_id
from orders
group by cust_id
having count(*) > 3




// ─── 2 ───
 cust_id 
---------
       3
       1
(2 rows)