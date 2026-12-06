"use strict";

// Version 1: nested callbacks. The nesting makes the sequence harder to scan.
function runCallbackStage(stageName, nextStage) {
  setTimeout(() => {
    console.log(`Callback stage complete: ${stageName}`);
    nextStage();
  }, 1000);
}

function runWithNestedCallbacks() {
  console.log("Starting callback version");
  runCallbackStage("design", () => {
    runCallbackStage("build", () => {
      runCallbackStage("test", () => {
        runCallbackStage("deploy", () => {
          runCallbackStage("celebrate", () => {
            console.log("Callback pipeline complete");
            runWithAsyncAwait();
          });
        });
      });
    });
  });
}

// Promise-based stage used by the async/await version.
function waitForStage(stageName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Async/await stage complete: ${stageName}`);
      resolve();
    }, 1000);
  });
}

async function runWithAsyncAwait() {
  console.log("Starting async/await version");
  await waitForStage("design");
  await waitForStage("build");
  await waitForStage("test");
  await waitForStage("deploy");
  await waitForStage("celebrate");
  console.log("Async/await pipeline complete");
}

// async/await keeps the same sequential behavior while making each step
// read from top to bottom, avoiding deeply nested callback indentation.
runWithNestedCallbacks();
