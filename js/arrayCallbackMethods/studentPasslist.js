/*
Problem Statement:
Student Pass List

Expected Output:
[78, 90, 60, 82]
*/

const marks = [35, 78, 90, 25, 60, 48, 82];

const passedStudents = marks.filter(mark => mark >= 50);

console.log(passedStudents);