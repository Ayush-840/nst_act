truncate  table staging_orders;
select order_id,customer,amount
from staging_orders