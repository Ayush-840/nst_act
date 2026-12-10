// ─── 4 ───
select
customer_id,
upper(full_name) as name_upper,
lower(city) as city_clean,
lower(trim(email)) as email_clean,
length(trim(email)) as email_length
from customers
order by email_length asc;


// ─── 7 ───
 customer_id |  name_upper  | city_clean |     email_clean     | email_length 
-------------+--------------+------------+---------------------+--------------
         106 | NEHA KAPOOR  | pune       | neha@test.com       |           13
         101 | RAHUL SHARMA | mumbai     | rahul@test.com      |           14
         102 | PRIYA VERMA  | delhi      | priya@gmail.com     |           15
         104 | SNEHA GUPTA  | chennai    | sneha@yahoo.com     |           15
         103 | AARAV MEHTA  | bengaluru  | aarav@outlook.com   |           17
         105 | VIKRAM SINGH | kolkata    | vikram@zestshop.com |           19
(6 rows)