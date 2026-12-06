"use strict";

function loadProfile() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Profile Loaded"), 2000);
  });
}

function loadPosts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Posts Loaded"), 1500);
  });
}

function loadMessages() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Messages Loaded"), 1000);
  });
}

// Add an occasional rejection while preserving each section's load delay.
function sometimesReject(promise, moduleName) {
  return promise.then((result) => {
    if (Math.random() < 0.3) {
      throw new Error(`${moduleName} could not be loaded`);
    }
    return result;
  });
}

async function loadDashboard() {
  const startTime = Date.now();
  const results = await Promise.allSettled([
    sometimesReject(loadProfile(), "Profile"),
    sometimesReject(loadPosts(), "Posts"),
    sometimesReject(loadMessages(), "Messages")
  ]);
  const elapsedTime = Date.now() - startTime;

  results.forEach((result, index) => {
    const moduleName = ["Profile", "Posts", "Messages"][index];
    if (result.status === "fulfilled") {
      console.log(`${moduleName}: succeeded — ${result.value}`);
    } else {
      console.error(`${moduleName}: failed — ${result.reason.message}`);
    }
  });

  console.log(`Total time: ${elapsedTime} ms`);
}

loadDashboard().catch((error) => console.error("Dashboard error:", error));
