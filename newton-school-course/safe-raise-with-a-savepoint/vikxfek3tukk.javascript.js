begin;
update employees set salary=salary+5000;
savepoint sp1;
delete from employees where department='Intern';
rollback to sp1;
commit;
select * from employees