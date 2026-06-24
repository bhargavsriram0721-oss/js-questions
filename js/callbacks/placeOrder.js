/*
Problem Statement:
Order Confirmation

Expected Output:
Order Placed
Order Confirmed
*/

function placeOrder(callback) {
    console.log("Order Placed");
    callback();
}

function confirmOrder() {
    console.log("Order Confirmed");
}

placeOrder(confirmOrder);