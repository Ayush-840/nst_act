// ─── 4 ───
select 
* from Applicants
where gpa >= 3.7 and entrance_score >= 85;

select * from Applicants
where gpa >= 3.0 and entrance_score >= 70 and age BETWEEN 17 AND 22;

select * from Applicants
where(gpa >= 2.8 or entrance_score >= 75)
and status = 'Pending';

select * from Applicants
where gpa > 3.5 and status != 'Pending';

select * from Applicants
where (preferred_major = 'Computer Science' or preferred_major = 'Engineering') and gpa >= 3.0

// ─── 8 ───
 applicant_id |   full_name   | age | gpa  | entrance_score | preferred_major  | status  
--------------+---------------+-----+------+----------------+------------------+---------
            1 | Aditya Sharma |  18 | 3.80 |             88 | Computer Science | Pending
            3 | Deepika Nair  |  17 | 3.75 |             91 | Engineering      | Pending
(2 rows)

 applicant_id |   full_name   | age | gpa  | entrance_score | preferred_major  | status  
--------------+---------------+-----+------+----------------+------------------+---------
            1 | Aditya Sharma |  18 | 3.80 |             88 | Computer Science | Pending
            2 | Bhavna Patel  |  20 | 3.20 |             74 | Mathematics      | Pending
            3 | Deepika Nair  |  17 | 3.75 |             91 | Engineering      | Pending
(3 rows)

 applicant_id |   full_name   | age | gpa  | entrance_score | preferred_major  | status  
--------------+---------------+-----+------+----------------+------------------+---------
            1 | Aditya Sharma |  18 | 3.80 |             88 | Computer Science | Pending
            2 | Bhavna Patel  |  20 | 3.20 |             74 | Mathematics      | Pending
            3 | Deepika Nair  |  17 | 3.75 |             91 | Engineering      | Pending
(3 rows)

 applicant_id | full_name | age | gpa | entrance_score | preferred_major | status 
--------------+-----------+-----+-----+----------------+-----------------+--------
(0 rows)

 applicant_id |   full_name   | age | gpa  | entrance_score | preferred_major  | status  
--------------+---------------+-----+------+----------------+------------------+---------
            1 | Aditya Sharma |  18 | 3.80 |             88 | Computer Science | Pending
            3 | Deepika Nair  |  17 | 3.75 |             91 | Engineering      | Pending
(2 rows)