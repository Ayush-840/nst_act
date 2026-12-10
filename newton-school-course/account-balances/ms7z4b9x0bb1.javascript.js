select 
account_id,
balance_date,
balance as current_balance,
lead(balance) over(
    partition by account_id
)as next_balance,
lead(balance) over(
    partition by account_id
) - balance as balance_difference
from ACCOUNT_BALANCES
order by account_id,balance_date