// ─── 4 ───
select
username,
lower(split_part(email,'@',2)) as email_domain
from users

// ─── 9 ───
 username | email_domain 
----------+--------------
 alice    | gmail.com
 bob      | yahoo.com
 charlie  | outlook.com
(3 rows)