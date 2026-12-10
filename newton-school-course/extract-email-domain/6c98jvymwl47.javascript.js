// ─── 4 ───
SELECT
    username,
    LOWER(SPLIT_PART(email, '@', 2)) AS email_domain
FROM users
ORDER BY user_id;

// ─── 9 ───
 username | email_domain 
----------+--------------
 alice    | gmail.com
 bob      | yahoo.com
 charlie  | outlook.com
(3 rows)