/*
Problem Statement:
Employee Salary Report

Expected Output:
185000
*/

const salaries = [25000, 30000, 45000, 50000, 35000];

const totalSalary = salaries.reduce((sum, salary) => sum + salary, 0);

console.log(totalSalary);