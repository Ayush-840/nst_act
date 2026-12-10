// ─── 4 ───
select
outlet,
sale_date,
revenue,
round(
    avg(revenue) over(
        partition by outlet
        order by sale_date
        rows between 2 preceding and current row
    )
,2) as rolling_avg_revenue
from outlet_sales
order by outlet


// ─── 8 ───
   outlet    | sale_date  | revenue | rolling_avg_revenue 
-------------+------------+---------+---------------------
 North Block | 2026-08-01 | 1000.00 |             1000.00
 North Block | 2026-08-02 | 1200.00 |             1100.00
 North Block | 2026-08-03 |  900.00 |             1033.33
 North Block | 2026-08-04 | 1100.00 |             1066.67
 North Block | 2026-08-05 | 1300.00 |             1100.00
 South Block | 2026-08-01 |  800.00 |              800.00
 South Block | 2026-08-02 |  850.00 |              825.00
 South Block | 2026-08-03 |  900.00 |              850.00
(8 rows)