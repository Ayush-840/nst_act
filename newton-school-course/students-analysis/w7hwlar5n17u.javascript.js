// ─── 4 ───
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




// ─── 8 ───
    department    | student_count 
------------------+---------------
 Computer Science |             3
 Electronics      |             1
 Information Tech |             2
(3 rows)

    department    | student_count 
------------------+---------------
 Computer Science |             3
(1 row)