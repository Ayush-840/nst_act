// ─── 1 ───
-- select * from ACCOUNT_BALANCES


select
account_id,
balance_date,
balance as current_balance,
lead(balance) over(
    partition by account_id
)as next_balance,
lead(balance) over(
    partition by account_id
)- balance as balance_difference
from ACCOUNT_BALANCES

// ─── 5 ───
 account_id | balance_date | current_balance | next_balance | balance_difference 
------------+--------------+-----------------+--------------+--------------------
        101 | 2026-01-01   |           50000 |        52000 |               2000
        101 | 2026-01-02   |           52000 |        51000 |              -1000
        101 | 2026-01-03   |           51000 |        55000 |               4000
        101 | 2026-01-04   |           55000 |        53000 |              -2000
        101 | 2026-01-05   |           53000 |              |                   
(5 rows)