/*
Problem Statement:
User Profile Cards

Expected Output:
[
 "Welcome Rahul",
 "Welcome Priya",
 "Welcome Kiran",
 "Welcome Sneha"
]
*/

const users = ["Rahul", "Priya", "Kiran", "Sneha"];

const welcomeUsers = users.map(user => `Welcome ${user}`);

console.log(welcomeUsers);