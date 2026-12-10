select
username,
lower(split_part(email,'@',2)) as email_domain
from users