update employees
set salary = salary+5000
where department = 'Sales';

select emp_id, emp_name, department, salary
from employees