// ─── 1 ───
update employees
set salary = salary+5000
where department = 'Sales';
select emp_id, emp_name, department, salary from employees 


// ─── 2 ───
UPDATE 2
 emp_id |   emp_name   | department | salary 
--------+--------------+------------+--------
      2 | Priya Nair   | Tech       |  48000
      1 | Aarav Sharma | Sales      |  65000
      3 | Rahul Verma  | Sales      |  57000
(3 rows)