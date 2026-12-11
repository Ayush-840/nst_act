SELECT 
s.student_name,
count(*) AS total_books_issued
FROM students s
join issues i ON s.student_id = i.student_id
where s.department = 'CSE'
GROUP BY s.student_name
Having COUNT(*) >= 2
ORDER BY total_books_issued desc;