"use strict";

// Every stage waits asynchronously for 1–2 seconds and may fail. Promise
// callbacks resume on the event loop after the timer task completes.
function runDeliveryStep(stepName, successMessage) {
  return new Promise((resolve, reject) => {
    const delay = 1000 + Math.floor(Math.random() * 1001);

    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error(`${stepName} failed`));
        return;
      }

      console.log(successMessage);
      resolve();
    }, delay);
  });
}

async function runPipeline() {
  console.log("Start Pipeline");

  try {
    await runDeliveryStep("takeOrder", "Step 1: Order taken");
    await runDeliveryStep("prepare", "Step 2: Food prepared");
    await runDeliveryStep("pack", "Step 3: Package ready");
    await runDeliveryStep("dispatch", "Step 4: Out for delivery");
    await runDeliveryStep("deliver", "Delivery completed!");
  } catch (error) {
    // Throwing from an awaited Promise transfers control to this catch block.
    console.error("Pipeline failed!", error.message);
  }
}

runPipeline();
