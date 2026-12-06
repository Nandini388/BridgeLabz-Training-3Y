"use strict";

class BankAccount {
  #balance;

  constructor(initialBalance = 0) {
    if (!Number.isFinite(initialBalance) || initialBalance < 0) {
      throw new Error("Initial balance must be a non-negative number.");
    }
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Deposit amount must be greater than zero.");
    }
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Withdrawal amount must be greater than zero.");
    }
    if (amount > this.#balance) {
      throw new Error("Insufficient balance.");
    }
    this.#balance -= amount;
    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(500);
console.log(`Starting balance: $${account.getBalance().toFixed(2)}`);
console.log(`After deposit: $${account.deposit(200).toFixed(2)}`);
console.log(`After valid withdrawal: $${account.withdraw(100).toFixed(2)}`);

try {
  account.withdraw(1000);
} catch (error) {
  console.error("Withdrawal could not be completed:", error.message);
}

console.log(`Final balance: $${account.getBalance().toFixed(2)}`);
// The #balance field is private and can only be read through getBalance().
