/*
Problem Statement:
Online Shopping Cart

Expected Output:
[449.1, 899.1, 1349.1, 269.1, 719.1]
*/

const prices = [499, 999, 1499, 299, 799];

const discountedPrices = prices.map(price => price * 0.9);

console.log(discountedPrices);