// ─── 4 ───
select
d.DepartmentID,
d.departmentname,
d.location,
e.employeeid,
e.employeename
from Departments d
left join 
Employees e 
on e.DepartmentID = d.DepartmentID
order by DepartmentID asc,EmployeeID asc


// ─── 7 ───
 departmentid | departmentname  | location  | employeeid | employeename 
--------------+-----------------+-----------+------------+--------------
          101 | Sales           | Mumbai    |          1 | Rahul Sharma
          101 | Sales           | Mumbai    |          3 | Arjun Verma
          101 | Sales           | Mumbai    |          5 | Amit Singh
          101 | Sales           | Mumbai    |          6 | Neha Kapoor
          102 | Marketing       | Bangalore |          2 | Priya Mehta
          103 | Engineering     | Hyderabad |          4 | Sneha Iyer
          104 | Human Resources | Pune      |            | 
          105 | Finance         | Chennai   |            | 
(8 rows)