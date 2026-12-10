# Complete Customer Order List

## Course Context
**Course:** Newton School Course  
**Problem Slug:** `hihupfhjw30z`  
**Submission Time:** 2026-12-10T21:48:53.252Z

## Problem Statement

You are given two tables: customers and orders.

 * 
 customers contains customer information.

 
 
 
 Column Name
 Data Type
 Primary Key
 
 
 
 
 customer_id
 INT
 YES
 
 
 name
 VARCHAR(100)
 NO
 
 
 
 

 * 
 orders contains order records associated with customers.

 
 
 
 Column Name
 Data Type
 Primary Key
 
 
 
 
 order_id
 INT
 YES
 
 
 customer_id
 INT
 NO
 
 
 order_date
 DATE
 NO
 
 
 
 

The tables are already populated with data.

Write a SQL query to return a list of all customers and all orders.

 Customers who have not placed any order should still appear in the result.

 Orders that are not linked to any customer should also appear in the result.

 For customers without orders, the order details should be NULL.

 For orders without a matching customer, the customer details should be NULL.

Return the following columns:

customer_id, name, order_id, and order_date.

Sort the result by customer_id and order_date.

### Output
 customer_id | name | order_id | order_date 
-------------+---------+----------+------------
 1 | Alice | 22 | 2025-01-18
 2 | Bob | 14 | 2025-03-12
 3 | Charlie | 31 | 2025-01-14
 4 | David | 11 | 2025-06-17
 5 | Eve | 3 | 2025-04-08
 6 | Frank | 26 | 2025-06-03
 7 | Grace | 19 | 2025-06-06
 8 | Hannah | 15 | 2025-05-05
 9 | Isaac | 7 | 2025-04-04
 10 | Jack | 34 | 2025-03-27
 11 | Kathy | 29 | 2025-06-27
 12 | Leo | 1 | 2025-03-14
 13 | Mona | 40 | 2025-06-20
 14 | Nathan | 27 | 2025-02-22
 15 | Olivia | 18 | 2025-02-08
 16 | Peter | 23 | 2025-05-11
 17 | Quincy | 37 | 2025-02-05
 18 | Rachel | 5 | 2025-02-17
 19 | Sam | 16 | 2025-04-22
 20 | Tina | 35 | 2025-04-11
 21 | Uma | 8 | 2025-01-02
 22 | Victor | 32 | 2025-06-18
 23 | Wendy | 43 | 2025-05-15
 24 | Xander | 45 | 2025-03-23
 25 | Yara | 30 | 2025-03-16
 26 | Zane | 12 | 2025-02-01
 27 | Aaron | 2 | 2025-06-01
 28 | Bella | 20 | 2025-01-10
 29 | Cody | 41 | 2025-01-31
 30 | Diana | 36 | 2025-06-08
 31 | Ethan | 4 | 2025-01-25
 32 | Fiona | 49 | 2025-02-28
 33 | Gavin | 25 | 2025-03-07
 34 | Hailey | 46 | 2025-01-21
 35 | Ian | 38 | 2025-05-21
 36 | Jasmine | 10 | 2025-03-03
 37 | Kyle | | 
 38 | Laura | 48 | 2025-04-18
 39 | Martin | | 
 40 | Nina | 17 | 2025-03-19
 41 | Owen | 24 | 2025-06-12
 42 | Paula | 39 | 2025-03-25
 43 | Ron | 9 | 2025-06-24
 44 | Sophie | 13 | 2025-04-15
 45 | Tom | 42 | 2025-04-26
 46 | Ursula | 28 | 2025-04-05
 47 | Violet | 44 | 2025-02-10
 48 | Walter | 50 | 2025-03-10
 49 | Xenia | 6 | 2025-05-30
 50 | Yusuf | 21 | 2025-04-30
 | | 33 | 2025-02-13
 | | 47 | 2025-05-01
(52 rows)

### Example
Sample Input Tables

Table: customers

customer_id
name

1
Alice Smith

2
Bob Johnson

3
Charlie Brown

Table: orders

order_id
customer_id
order_date

101
1
2024-01-10

102
NULL
2024-01-11

103
2
2024-02-05

104
99
2024-03-01

Sample Output Table

customer_id
name
order_id
order_date

1
Alice Smith
101
2024-01-10

2
Bob Johnson
103
2024-02-05

3
Charlie Brown
NULL
NULL

NULL
NULL
102
2024-01-11

NULL
NULL
104
2024-03-01

## Solution

```js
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
```

---
*Auto-generated by [UniSync Chrome Extension](https://github.com).*
