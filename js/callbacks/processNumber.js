/*
Problem Statement:
Number Processor

Expected Output:
Number received: 25
*/

function processNumber(callback) {
    callback(25);
}

function displayNumber(num) {
    console.log("Number received:", num);
}

processNumber(displayNumber);