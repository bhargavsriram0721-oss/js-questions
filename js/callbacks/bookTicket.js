/*
Problem Statement:
Movie Ticket Booking

Expected Output:
Booking Ticket...
Ticket Booked Successfully
*/

function bookTicket(callback) {
    console.log("Booking Ticket...");
    callback();
}

function ticketBooked() {
    console.log("Ticket Booked Successfully");
}

bookTicket(ticketBooked);