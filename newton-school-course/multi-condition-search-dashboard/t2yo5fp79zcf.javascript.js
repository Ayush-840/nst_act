// ─── 2 ───
 patient_id |  full_name  | age | gender | blood_type | department |   diagnosis   |  city  | insurance  |  status  
------------+-------------+-----+--------+------------+------------+---------------+--------+------------+----------
          1 | Arjun Mehta |  45 | Male   | O+         | Cardiology | Hypertension  | Mumbai | StarHealth | Admitted
          3 | Rahul Gupta |  50 | Male   | B-         | Cardiology | Heart Failure | Mumbai | MaxBupa    | Critical
(2 rows)

 patient_id | full_name | age | gender | blood_type | department | diagnosis | city | insurance | status 
------------+-----------+-----+--------+------------+------------+-----------+------+-----------+--------
(0 rows)

 patient_id |  full_name   | age | gender | blood_type | department |     diagnosis     | city  | insurance |   status   
------------+--------------+-----+--------+------------+------------+-------------------+-------+-----------+------------
          2 | Priya Sharma |  32 | Female | A+         | Neurology  | Migraine Disorder | Delhi | MaxBupa   | Discharged
(1 row)



// ─── 4 ───
select * from Patients
where (department = 'Cardiology' or department='Neurology') and (status='Admitted' or status='Critical');

select * from Patients
where diagnosis like '%Artery%' or diagnosis like '%Bronchitis%';

select * from Patients
where 
gender = 'Female' and
age > 30 and (insurance = 'MaxBupa' or insurance = 'StarHealth')
order by age desc