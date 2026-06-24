/*
Problem Statement:
Student Result

Expected Output:
Result: Pass
*/

function checkResult(callback) {
    callback("Pass");
}

function displayResult(result) {
    console.log("Result:", result);
}

checkResult(displayResult);