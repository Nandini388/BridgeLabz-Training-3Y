"use strict";

console.log("Start");

setTimeout(() => {
  console.log("Timeout callback (macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise callback (microtask)");
});

console.log("Synchronous log");
console.log("End");

// After the current synchronous script finishes, JavaScript drains the
// microtask queue before it starts the next macrotask such as setTimeout.
