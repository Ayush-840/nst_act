select product_category,
round(sum(order_amount),2) as total_revenue,
count(*) as total_orders
from orders
where quantity >= 2
GROUP BY product_category
having SUM(order_amount) BETWEEN 5000 AND 50000
order by total_revenue desc
limit 2 offset 1;