// ─── 1 ───
-- Task 1: Retrieve highly rated (>= 4.7) books ordered by rating descending
SELECT title, author, rating 
FROM books 
WHERE rating >= 4.7 
ORDER BY rating DESC;

-- Task 2: Retrieve books published between 2010 and 2020 with > 1 available copies
SELECT * 
FROM books 
WHERE publication_year BETWEEN 2010 AND 2020 
  AND available_copies > 1;

-- Task 3: Retrieve unique genres
SELECT DISTINCT genre 
FROM books;

-- Task 4: Retrieve books where author's last name starts with 'M'
SELECT * 
FROM books 
WHERE author LIKE '%_M%';

// ─── 2 ───
          title           |      author      | rating 
--------------------------+------------------+--------
 Atomic Habits            | James Clear      |    4.9
 The Pragmatic Programmer | Andrew Hunt      |    4.8
 Clean Code               | Robert C. Martin |    4.7
(3 rows)

 book_id |     title     |   author    |   genre   | publication_year | available_copies | rating 
---------+---------------+-------------+-----------+------------------+------------------+--------
       3 | Atomic Habits | James Clear | Self-Help |             2018 |                5 |    4.9
(1 row)

   genre    
------------
 Technology
 Self-Help
(2 rows)

 book_id |   title    |      author      |   genre    | publication_year | available_copies | rating 
---------+------------+------------------+------------+------------------+------------------+--------
       2 | Clean Code | Robert C. Martin | Technology |             2008 |                1 |    4.7
(1 row)