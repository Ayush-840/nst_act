-- AI-generated: total logins for every user, including zero
SELECT
  u.username,
  COUNT(l.user_id) AS total_logins
FROM users u
LEFT JOIN logins l
  ON l.user_id = u.user_id
GROUP BY
  u.user_id,
  u.username
ORDER BY
  total_logins DESC,
  u.username;