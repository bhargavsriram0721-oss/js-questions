/*
Problem Statement:
Delayed Message

Expected Output:
Loading...
(after 2 seconds)
Welcome Back!
*/

function showMessage() {
    console.log("Loading...");

    setTimeout(function () {
        console.log("Welcome Back!");
    }, 2000);
}

showMessage();