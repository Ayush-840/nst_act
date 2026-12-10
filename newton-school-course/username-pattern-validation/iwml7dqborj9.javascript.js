// ─── 1 ───
select username from Users where username like '______';
select username from Users where username like '_______';
select username from Users where username like '%\_%';
select username from Users where username like 'usr____'

// ─── 2 ───
 username 
----------
 alice1
(1 row)

 username 
----------
 usr_001
(1 row)

 username 
----------
 usr_001
(1 row)

 username 
----------
 usr_001
(1 row)