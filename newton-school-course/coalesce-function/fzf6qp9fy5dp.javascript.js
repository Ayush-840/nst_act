select 
category,
sum(sales_amount) as total_sales,
sum(COALESCE(discount,0)) as total_discount
from ProductSales
group by category;