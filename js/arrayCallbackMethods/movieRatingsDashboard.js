/*
Problem Statement:
Movie Ratings Dashboard

Expected Output:
[4.9, 4.5, 4.2, 3.8, 3.2, 2.5]
*/

const ratings = [4.2, 3.8, 4.9, 2.5, 4.5, 3.2];

const sortedRatings = [...ratings].sort((a, b) => b - a);

console.log(sortedRatings);