select * from Customers
where region in('Asia-Pacific','Middle East');

select * from Customers
where country in ('Japan','India','China');

select * from Customers
where account_type in ('Business','Enterprise');

select * from Customers
where region not in ('North America','Europe')