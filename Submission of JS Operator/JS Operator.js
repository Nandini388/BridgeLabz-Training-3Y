// Q1: Scope Conflict Resolver
let bonus = 5000;

function calculateSalary(isPermanent) {
  let salary = 40000;
  if (isPermanent) salary += bonus;
  console.log(`Total salary: ${salary}`);
}

calculateSalary(true);
calculateSalary(false);

// Q2: String Manipulation Report
const productName = " wireless headphones PRO ";
let cleanedTitle = productName
  .trim()
  .toLowerCase()
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ")
  .replace("Pro", "Pro Edition");

console.log(`Cleaned title: ${cleanedTitle}`);
console.log(`Title length: ${cleanedTitle.length}`);

// Q3: Math Utility Dashboard
const x = 16.75;
const rounded = Math.round(x);
const squareRoot = Math.sqrt(x);
const cube = Math.pow(x, 3);
const randomNumber = Math.floor(Math.random() * 41) + 10;

console.log(`Number: ${x}, Rounded: ${rounded}, Square root: ${squareRoot}, Cube: ${cube}, Random (10–50): ${randomNumber}`);

// Q4: Array Performance Analyzer
const scores = Array.from({ length: 8 }, () =>
  Math.floor(Math.random() * 71) + 30
);
const highest = Math.max(...scores);
const lowest = Math.min(...scores);
const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
const passed = scores.filter(score => score >= 50).length;

console.log(`Scores: ${scores.join(", ")}`);
console.log(`Highest: ${highest}, Lowest: ${lowest}, Average: ${average.toFixed(2)}, Passed: ${passed}`);

// Q5: Boolean Logic Access System
function checkSecurity(isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside) {
  const secure = isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside;
  console.log(secure ? "Secure" : "Unsafe");
}

checkSecurity(true, true, true, true);
checkSecurity(true, false, true, true);
checkSecurity(true, true, false, true);
