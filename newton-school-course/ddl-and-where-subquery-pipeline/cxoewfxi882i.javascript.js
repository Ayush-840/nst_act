// ─── 1 ───
-- select * from accounts;
-- select * from transactions;

select
account_id,
account_holder,
branch,
account_type,
account_status,
balance,
opened_date
from accounts
where account_id NOT IN(
    select account_id from transactions
    
)


// ─── 6 ───
 account_id | account_holder |  branch   | account_type | account_status |  balance  | opened_date 
------------+----------------+-----------+--------------+----------------+-----------+-------------
          1 | Amit Sharma    | Mumbai    | Savings      | Active         |  45200.00 | 2023-01-10
          2 | Priya Mehta    | Bangalore | Current      | Active         | 128000.00 | 2022-11-05
          3 | Ravi Kumar     | Mumbai    | Premium      | Active         | 310000.00 | 2022-05-18
          4 | Sneha Iyer     | Delhi     | Savings      | Inactive       |   8900.00 | 2024-02-14
          5 | Karan Patel    | Bangalore | Savings      | Active         |  62000.00 | 2022-09-21
          6 | Divya Nair     | Mumbai    | Current      | Active         |  95000.00 | 2023-07-30
(6 rows)