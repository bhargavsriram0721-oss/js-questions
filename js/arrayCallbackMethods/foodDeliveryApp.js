/*
Problem Statement:
Food Delivery App

Expected Output:
[
 { id: 2, status: "Pending" },
 { id: 5, status: "Pending" }
]
*/

const orders = [
    { id: 1, status: "Delivered" },
    { id: 2, status: "Pending" },
    { id: 3, status: "Delivered" },
    { id: 4, status: "Cancelled" },
    { id: 5, status: "Pending" }
];

const pendingOrders = orders.filter(
    order => order.status === "Pending"
);

console.log(pendingOrders);