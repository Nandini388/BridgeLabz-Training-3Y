"use strict";

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicle, plateNumber) {
    super(name, rating);
    this.vehicle = vehicle;
    this.plateNumber = plateNumber;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
  }

  calculateFare() {
    if (!Number.isFinite(this.distance) || this.distance < 0) {
      throw new Error("Trip distance must be a non-negative number.");
    }
    const baseFare = 40;
    const farePerKilometer = 12;
    return baseFare + this.distance * farePerKilometer;
  }
}

const driver = new Driver("Sam", 4.9, "Blue sedan", "KA-01-AB-1234");
console.log(
  `Driver: ${driver.name}, rating ${driver.rating}, vehicle ${driver.vehicle} (${driver.plateNumber})`
);

try {
  const trip = new Trip("Central Station", "City Mall", 8.5);
  console.log(
    `Trip: ${trip.fromLocation} to ${trip.toLocation}; fare $${trip.calculateFare().toFixed(2)}`
  );

  const invalidTrip = new Trip("City Mall", "Airport", -4);
  console.log(invalidTrip.calculateFare());
} catch (error) {
  console.error("Could not calculate trip fare:", error.message);
}

