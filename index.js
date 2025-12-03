// Exercise 1: Tonnage Validation

// Exercise 2: Strictness Check
let costStr = "5000";
let costNum = 5000;

console.log("== result:", costStr == costNum); // true (loose comparison)
console.log("=== result:", costStr === costNum); // false (strict comparison)

// Why is === safer?
console.log("Explanation: === prevents type coercion.");

// Exercise 3: Complex Validation
let dealerName = "AB"; // try "A" to test failure
let costUgX = 15000; // must be at least 10000

let isValidRecord = dealerName.length >= 2 && costUgX >= 10000;

console.log("Record valid:", isValidRecord);

// Exercise 4: Date Logging
let today = new Date();

let day = today.getDate();
let month = today.getMonth() + 1; // months are 0-indexed
let year = today.getFullYear();

console.log(`Sale on: ${day}/${month}/${year}`);
