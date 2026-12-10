-- Task 1: Find Cardiology/Neurology patients who are Admitted/Critical
SELECT * 
FROM Patients
WHERE department IN ('Cardiology', 'Neurology')
  AND status IN ('Admitted', 'Critical');

-- Task 2: Find diagnoses containing Artery or Bronchitis
SELECT * 
FROM Patients
WHERE diagnosis LIKE '%Artery%' 
   OR diagnosis LIKE '%Bronchitis%';

-- Task 3: Find female patients over 30 with StarHealth/MaxBupa insurance (sorted by age DESC)
SELECT * 
FROM Patients
WHERE gender = 'Female'
  AND age > 30
  AND insurance IN ('StarHealth', 'MaxBupa')
ORDER BY age DESC;