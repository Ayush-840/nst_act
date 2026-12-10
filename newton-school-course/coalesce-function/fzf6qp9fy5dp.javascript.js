// ─── 4 ───
select
category,
sum(sales_amount) as total_sales,
sum(coalesce(discount,0)) as total_discount
from ProductSales
group by category;

-- select 
-- category,
-- sum(sales_amount) as total_sales,
-- sum(COALESCE(discount,0)) as total_discount
-- from ProductSales
-- group by category;

// ─── 10 ───
  category   | total_sales | total_discount 
-------------+-------------+----------------
 Furniture   |        1350 |             35
 Electronics |        1540 |             50
 Apparel     |         290 |             13
(3 rows)