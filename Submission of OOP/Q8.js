"use strict";

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

// A method added to the parent prototype is inherited by child instances.
MovieTicket.prototype.printTicket = function () {
  console.log(`Movie: ${this.movieName}`);
  console.log(`Seat: ${this.seatNo}`);
  console.log(`Ticket price: $${this.price.toFixed(2)}`);
};

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

const ticket = new OnlineTicket("The Last Voyage", "B12", 12, 1.5);
ticket.printTicket(); // Resolved from MovieTicket.prototype via the prototype chain.
console.log(`Convenience fee: $${ticket.convenienceFee.toFixed(2)}`);
console.log(`Total amount: $${ticket.getTotalAmount().toFixed(2)}`);
console.log(
  `Prototype chain works: ${MovieTicket.prototype.isPrototypeOf(ticket)}`
);
