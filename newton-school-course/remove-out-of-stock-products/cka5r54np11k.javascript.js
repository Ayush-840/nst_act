// ─── 2 ───
DELETE 2
 product_id | product_name | stock 
------------+--------------+-------
          1 | Notebook     |    12
          3 | Marker       |     5
(2 rows)



// ─── 4 ───
DELETE from products 
where stock = 0;
select * from products