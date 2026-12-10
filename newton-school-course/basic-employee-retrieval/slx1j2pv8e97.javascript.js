-- Hint 1: Use concatenation to combine first_name and last_name into one column.
select concat(first_name,' ',last_name) as full_name,job_title,salary from Employees;
select * from Employees;
select emp_id AS "Employee ID",email AS "Email Address",department AS "Department Name" from Employees;


-- Hint 3: Use AS to assign custom column names in the output.