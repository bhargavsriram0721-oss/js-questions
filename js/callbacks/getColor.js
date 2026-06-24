/*
Problem Statement:
Favorite Color

Expected Output:
My favorite color is Blue
*/

function getColor(callback) {
    callback("Blue");
}

function displayColor(color) {
    console.log("My favorite color is " + color);
}

getColor(displayColor);