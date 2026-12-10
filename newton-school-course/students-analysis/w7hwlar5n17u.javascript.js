select
department,
count(*) as student_count
from STUDENTS
group by department
order by department;

select
department,
count(*) as student_count
from STUDENTS
group by department
order by student_count desc
limit 1


-- select 
-- department,
-- count(*) as student_count
-- from STUDENTS
-- group by department
-- order by department asc;