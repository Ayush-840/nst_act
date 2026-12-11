-- select 
-- researcher_id,
-- researcher_name
-- select * from ResearchGrants;

select
researcher_id,
researcher_name,
department,
grant_amount
from ResearchGrants r1
where grant_amount >(
    select avg(grant_amount) from ResearchGrants r2
    where r1.department=r2.department
)
order by department asc,grant_amount desc