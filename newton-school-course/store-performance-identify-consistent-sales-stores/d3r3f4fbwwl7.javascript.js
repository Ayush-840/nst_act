SELECT
    store_name,
    COUNT(sales_month) AS months,
    ROUND(AVG(monthly_sales), 1) AS avg_monthly_sales
FROM (
    SELECT
        store_id,
        store_name,
        sales_month,
        SUM(amount) AS monthly_sales
    FROM store_sales
    GROUP BY
        store_id,
        store_name,
        sales_month
) AS monthly_totals
GROUP BY
    store_id,
    store_name
HAVING
    COUNT(sales_month) >= 2
    AND AVG(monthly_sales) >= 16000
ORDER BY
    avg_monthly_sales DESC,
    store_name ASC;