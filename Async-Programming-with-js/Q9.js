"use strict";

// Predicted output:
// Script start
// Script end
// Promise callback
// Timeout callback
//
// Synchronous statements run first. Promise reactions enter the microtask
// queue, which is drained after the current script. setTimeout callbacks are
// macrotasks and run in a later event-loop turn.

console.log("Script start");
setTimeout(() => console.log("Timeout callback"), 0);
Promise.resolve().then(() => console.log("Promise callback"));
console.log("Script end");
