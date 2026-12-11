-- select * from 
-- daily_sales;

select
sale_date,
units_sold,
round(
    avg(units_sold) over(
        order by sale_date
        rows between 2 preceding and  current row
    ),1
)as moving_avg_3d,

sum(units_sold) over(
    order by sale_date
)as running_total,