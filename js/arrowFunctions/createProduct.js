/*
Problem Statement:
Create a Product Object

Output:
{ name: 'Laptop', price: 50000 }
*/

const createProduct = (name, price) => ({
    name: name,
    price: price
});

console.log(createProduct("Laptop", 50000));