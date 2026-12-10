// ─── 2 ───
TRUNCATE TABLE
 order_id | customer | amount 
----------+----------+--------
(0 rows)



// ─── 4 ───
truncate table staging_orders ;
select * from staging_orders