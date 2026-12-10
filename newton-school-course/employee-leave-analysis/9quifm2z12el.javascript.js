-- select
-- upper(EmployeeName),
-- LeaveEndDate - LeaveStartDate +1  as TotalLeaveDays,
-- coalesce(LeaveType,'Not Specified') as LeaveType
-- from EmployeeLeaves
-- order by TotalLeaveDays desc

SELECT
    UPPER(EmployeeName) AS EmployeeName,
    SUM(LeaveEndDate - LeaveStartDate + 1) AS TotalLeaveDays,
    COALESCE(LeaveType, 'Not Specified') AS LeaveType
FROM EmployeeLeaves
GROUP BY EmployeeName, LeaveType
ORDER BY TotalLeaveDays DESC;