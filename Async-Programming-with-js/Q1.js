"use strict";

// One shared helper makes each preparation step asynchronous and fallible.
function createCoffeeStep(stepName) {
  return function () {
    return new Promise((resolve, reject) => {
      const delay = 1000 + Math.floor(Math.random() * 1001);
      console.log(`${stepName} started...`);

      setTimeout(() => {
        if (Math.random() < 0.15) {
          reject(new Error(`${stepName} failed.`));
          return;
        }

        console.log(`${stepName} complete.`);
        resolve();
      }, delay);
    });
  };
}

const boilWater = createCoffeeStep("Boiling water");
const brewCoffee = createCoffeeStep("Brewing coffee");
const pourIntoCup = createCoffeeStep("Pouring coffee into a cup");

// Each then waits for the Promise returned by the preceding step.
boilWater()
  .then(brewCoffee)
  .then(pourIntoCup)
  .then(() => console.log("Coffee ready for the team!"))
  .catch((error) => console.error("Coffee process failed:", error.message));
