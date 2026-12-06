"use strict";

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    return `${this.name} handles ${this.department} tasks.`;
  }
}

class Manager extends Employee {
  work() {
    return `${this.name} coordinates the ${this.department} team.`;
  }
}

const team = [
  new Employee("Mira", "Design"),
  new Manager("Ravi", "Engineering"),
  new Employee("Noor", "Support"),
  new Manager("Tara", "Sales")
];

// The same method call dispatches to the version for each object's class.
team.forEach((employee) => console.log(employee.work()));
