"use strict";

function deployServer(serverName, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error(`${serverName} deployment failed.`));
        return;
      }

      resolve(`${serverName} deployment finished`);
    }, delay);
  });
}

const serverA = deployServer("Server A", 2000);
const serverB = deployServer("Server B", 3000);

// Both deployments run concurrently. Promise.all waits for both to succeed.
Promise.all([serverA, serverB])
  .then(() => console.log("Deployment completed for all servers"))
  .catch((error) => console.error("Deployment error:", error.message));

// Promise.race settles with the first server result or failure.
Promise.race([serverA, serverB])
  .then((serverResult) => console.log("Fastest response:", serverResult))
  .catch((error) => console.error("Fastest response failed:", error.message));
