/*
Problem Statement:
Greeting Callback

Expected Output:
Hello Rahul
*/

function welcomeUser(callback) {
    callback("Rahul");
}

function greet(name) {
    console.log("Hello " + name);
}

welcomeUser(greet);