select
c.name,
o.amount
from customers c
left join
orders o
on c.customer_id = o.customer_id
order by c.customer_id asc,o.order_id asc