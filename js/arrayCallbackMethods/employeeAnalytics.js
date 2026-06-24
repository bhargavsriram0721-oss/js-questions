/*
Problem Statement:
Company Employee Analytics
*/

const employees = [
    { name: "Rahul", salary: 30000 },
    { name: "Priya", salary: 45000 },
    { name: "Kiran", salary: 25000 },
    { name: "Sneha", salary: 50000 }
];

// 1. Employee Names
const employeeNames = employees.map(emp => emp.name);
console.log("Employee Names:", employeeNames);

// 2. Employee earning 50000
const highestPaid = employees.find(emp => emp.salary === 50000);
console.log("Employee earning 50000:", highestPaid);

// 3. Total Salary
const totalSalary = employees.reduce(
    (sum, emp) => sum + emp.salary,
    0
);
console.log("Total Salary:", totalSalary);

// 4. Ascending Order of Salary
const sortedEmployees = [...employees].sort(
    (a, b) => a.salary - b.salary
);
console.log("Sorted Employees:", sortedEmployees);