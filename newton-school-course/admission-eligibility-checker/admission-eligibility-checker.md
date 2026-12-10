# Admission Eligibility Checker

## Course Context
**Course:** Newton School Course  
**Problem Slug:** `bqrmllzyzoum`  
**Submission Time:** 2026-12-10T12:22:55.118Z

## Problem Statement

PrimeVarsity University requires applicant eligibility filtering.

Applicants table:

+--------------+--------------+-----+------+----------------+------------------+---------+
| applicant_id | full_name | age | gpa | entrance_score | preferred_major | status |
+--------------+--------------+-----+------+----------------+------------------+---------+
| 1 | Aditya Sharma | 18 | 3.8 | 88 | Computer Science | Pending |
| 2 | Bhavna Patel | 20 | 3.2 | 74 | Mathematics | Pending |
| 3 | Deepika Nair | 17 | 3.75 | 91 | Engineering | Pending |
+--------------+--------------+-----+------+----------------+------------------+---------+

Tasks:

1. Find Merit Scholarship applicants (i.e., gpa &gt;= 3.7 and entrance_score &gt;= 85)

2. Find Standard Admission applicants (i.e, gpa &gt;= 3.0 anfd entrance_score &gt;= 70 and age BETWEEN 17 AND 22)

3. Find Conditional Admission applicants (i.e., either gpa &gt;= 2.8 or entrance_score &gt;= 75)

and status = &#39;Pending&#39;)

4. Find non-pending applicants with GPA &gt; 3.5 (status isnot &#39;Pending&#39;

and gpa &gt; 3.5)

5. Find CS or Engineering applicants with GPA &gt;= 3.0.

### Output
 applicant_id | full_name | age | gpa | entrance_score | preferred_major | status 
--------------+---------------+-----+------+----------------+------------------+---------
 1 | Aditya Sharma | 18 | 3.80 | 88 | Computer Science | Pending
 3 | Deepika Nair | 17 | 3.75 | 91 | Engineering | Pending
(2 rows)

 applicant_id | full_name | age | gpa | entrance_score | preferred_major | status 
--------------+---------------+-----+------+----------------+------------------+---------
 1 | Aditya Sharma | 18 | 3.80 | 88 | Computer Science | Pending
 2 | Bhavna Patel | 20 | 3.20 | 74 | Mathematics | Pending
 3 | Deepika Nair | 17 | 3.75 | 91 | Engineering | Pending
(3 rows)

 applicant_id | full_name | age | gpa | entrance_score | preferred_major | status 
--------------+---------------+-----+------+----------------+------------------+---------
 1 | Aditya Sharma | 18 | 3.80 | 88 | Computer Science | Pending
 2 | Bhavna Patel | 20 | 3.20 | 74 | Mathematics | Pending
 3 | Deepika Nair | 17 | 3.75 | 91 | Engineering | Pending
(3 rows)

 applicant_id | full_name | age | gpa | entrance_score | preferred_major | status 
--------------+-----------+-----+-----+----------------+-----------------+--------
(0 rows)

 applicant_id | full_name | age | gpa | entrance_score | preferred_major | status 
--------------+---------------+-----+------+----------------+------------------+---------
 1 | Aditya Sharma | 18 | 3.80 | 88 | Computer Science | Pending
 3 | Deepika Nair | 17 | 3.75 | 91 | Engineering | Pending
(2 rows)

## Solution

```js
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
```

---
*Auto-generated by [UniSync Chrome Extension](https://github.com).*
