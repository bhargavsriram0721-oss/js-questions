/*
Problem Statement:
Product Search

Expected Output:
Keyboard
*/

const products = [
    "Laptop",
    "Mobile",
    "Headphones",
    "Keyboard",
    "Mouse"
];

const product = products.find(item => item === "Keyboard");

console.log(product);