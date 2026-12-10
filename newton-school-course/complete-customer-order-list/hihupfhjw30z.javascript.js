// ─── 2 ───
 customer_id |  name   | order_id | order_date 
-------------+---------+----------+------------
           1 | Alice   |       22 | 2025-01-18
           2 | Bob     |       14 | 2025-03-12
           3 | Charlie |       31 | 2025-01-14
           4 | David   |       11 | 2025-06-17
           5 | Eve     |        3 | 2025-04-08
           6 | Frank   |       26 | 2025-06-03
           7 | Grace   |       19 | 2025-06-06
           8 | Hannah  |       15 | 2025-05-05
           9 | Isaac   |        7 | 2025-04-04
          10 | Jack    |       34 | 2025-03-27
          11 | Kathy   |       29 | 2025-06-27
          12 | Leo     |        1 | 2025-03-14
          13 | Mona    |       40 | 2025-06-20
          14 | Nathan  |       27 | 2025-02-22
          15 | Olivia  |       18 | 2025-02-08
          16 | Peter   |       23 | 2025-05-11
          17 | Quincy  |       37 | 2025-02-05
          18 | Rachel  |        5 | 2025-02-17
          19 | Sam     |       16 | 2025-04-22
          20 | Tina    |       35 | 2025-04-11
          21 | Uma     |        8 | 2025-01-02
          22 | Victor  |       32 | 2025-06-18
          23 | Wendy   |       43 | 2025-05-15
          24 | Xander  |       45 | 2025-03-23
          25 | Yara    |       30 | 2025-03-16
          26 | Zane    |       12 | 2025-02-01
          27 | Aaron   |        2 | 2025-06-01
          28 | Bella   |       20 | 2025-01-10
          29 | Cody    |       41 | 2025-01-31
          30 | Diana   |       36 | 2025-06-08
          31 | Ethan   |        4 | 2025-01-25
          32 | Fiona   |       49 | 2025-02-28
          33 | Gavin   |       25 | 2025-03-07
          34 | Hailey  |       46 | 2025-01-21
          35 | Ian     |       38 | 2025-05-21
          36 | Jasmine |       10 | 2025-03-03
          37 | Kyle    |          | 
          38 | Laura   |       48 | 2025-04-18
          39 | Martin  |          | 
          40 | Nina    |       17 | 2025-03-19
          41 | Owen    |       24 | 2025-06-12
          42 | Paula   |       39 | 2025-03-25
          43 | Ron     |        9 | 2025-06-24
          44 | Sophie  |       13 | 2025-04-15
          45 | Tom     |       42 | 2025-04-26
          46 | Ursula  |       28 | 2025-04-05
          47 | Violet  |       44 | 2025-02-10
          48 | Walter  |       50 | 2025-03-10
          49 | Xenia   |        6 | 2025-05-30
          50 | Yusuf   |       21 | 2025-04-30
             |         |       33 | 2025-02-13
             |         |       47 | 2025-05-01
(52 rows)



// ─── 4 ───


select 
 c.customer_id,
 c.name,
 o.order_id,
 o.order_date
from customers c
full outer join
orders o 
on o.customer_id = c.customer_id
order by
c.customer_id,
o.order_date;