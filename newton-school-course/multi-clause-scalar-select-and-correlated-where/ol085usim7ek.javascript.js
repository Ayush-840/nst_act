SELECT 
    a.account_holder,
    a.branch,
    ROUND(a.balance, 2) AS balance,
    ROUND(
        (SELECT AVG(a_sub.balance) 
         FROM accounts a_sub 
         WHERE a_sub.branch = a.branch), 
        2
    ) AS branch_avg,
    ROUND(
        a.balance - (SELECT AVG(a_sub.balance) 
                     FROM accounts a_sub 
                     WHERE a_sub.branch = a.branch), 
        2
    ) AS balance_diff,
    CASE 
        WHEN (a.balance - (SELECT AVG(a_sub.balance) 
                           FROM accounts a_sub 
                           WHERE a_sub.branch = a.branch)) > 100000 
            THEN 'Significantly Above'
        ELSE 'Moderately Above'
    END AS performance_label
FROM accounts a
WHERE a.balance > (
    SELECT AVG(a_sub.balance) 
    FROM accounts a_sub 
    WHERE a_sub.branch = a.branch
)
ORDER BY balance_diff DESC;