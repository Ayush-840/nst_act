// ─── 1 ───
-- Hint 1: Use LIKE with % wildcards.
select * from Products
where product_name like '%Samsung%';

-- Hint 2: Match values starting with a word.
select * from Products
where product_name like '%Apple%';
-- Hint 3: Match values ending with a word.
select * from Products
where product_name like '%Laptop%';

select * from Products
where product_name like '%Headphones%'

-- Hint 4: Combine LIKE with another condition.

// ─── 8 ───
 product_id |    product_name    |  category  |  brand  |  price   | stock 
------------+--------------------+------------+---------+----------+-------
          1 | Samsung Galaxy S24 | Smartphone | Samsung | 79999.00 |   150
(1 row)

 product_id |    product_name     |  category  | brand |   price   | stock 
------------+---------------------+------------+-------+-----------+-------
          2 | Apple iPhone 15 Pro | Smartphone | Apple | 129999.00 |    80
(1 row)

 product_id | product_name | category | brand | price | stock 
------------+--------------+----------+-------+-------+-------
(0 rows)

 product_id |        product_name        | category | brand |  price   | stock 
------------+----------------------------+----------+-------+----------+-------
          3 | Sony WH-1000XM5 Headphones | Audio    | Sony  | 29999.00 |   200
(1 row)