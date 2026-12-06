"use strict";

function getBugs() {
  return new Promise((resolve, reject) => {
    const shouldFail = Math.random() < 0.3;

    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Bug tracker API request failed."));
        return;
      }

      resolve(["UI glitch", "API timeout", "Login failure"]);
    }, 1000);
  });
}

getBugs()
  .then((bugs) => {
    console.log("Current bugs:");
    console.table(bugs.map((description, index) => ({ number: index + 1, description })));
  })
  .catch((error) => {
    console.error("Could not fetch bugs:", error.message);
  });
