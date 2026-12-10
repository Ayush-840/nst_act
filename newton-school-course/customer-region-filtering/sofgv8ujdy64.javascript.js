// ─── 2 ───
 customer_id |  full_name   | country |    region    | order_count | account_type 
-------------+--------------+---------+--------------+-------------+--------------
           2 | Yuki Tanaka  | Japan   | Asia-Pacific |          40 | Personal
           3 | Ahmed Hassan | Egypt   | Middle East  |          20 | Business
(2 rows)

 customer_id |  full_name  | country |    region    | order_count | account_type 
-------------+-------------+---------+--------------+-------------+--------------
           2 | Yuki Tanaka | Japan   | Asia-Pacific |          40 | Personal
(1 row)

 customer_id |  full_name   | country |    region     | order_count | account_type 
-------------+--------------+---------+---------------+-------------+--------------
           1 | Liam Watson  | USA     | North America |          25 | Business
           3 | Ahmed Hassan | Egypt   | Middle East   |          20 | Business
(2 rows)

 customer_id |  full_name   | country |    region    | order_count | account_type 
-------------+--------------+---------+--------------+-------------+--------------
           2 | Yuki Tanaka  | Japan   | Asia-Pacific |          40 | Personal
           3 | Ahmed Hassan | Egypt   | Middle East  |          20 | Business
(2 rows)



// ─── 4 ───
select * from Customers
where region in('Asia-Pacific','Middle East');

select * from Customers
where country in ('Japan','India','China');

select * from Customers
where account_type in ('Business','Enterprise');

select * from Customers
where region not in ('North America','Europe')