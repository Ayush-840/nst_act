SELECT
    UPPER(EmployeeName) AS EmployeeName,
    SUM(LeaveEndDate - LeaveStartDate + 1) AS TotalLeaveDays,
    COALESCE(LeaveType, 'Not Specified') AS LeaveType
FROM EmployeeLeaves
GROUP BY EmployeeName, LeaveType
ORDER BY TotalLeaveDays DESC;

-- -SELECT
--     UPPER(EmployeeName) AS EmployeeName,
--     LeaveEndDate - LeaveStartDate + 1 AS TotalLeaveDays,
--     COALESCE(LeaveType, 'Not Specified') AS LeaveType
-- FROM EmployeeLeaves
-- ORDER BY TotalLeaveDays DESC;