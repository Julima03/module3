// let a = 2, b = 3;
// let result = `${a} + ${b} is `;
// if (a + b < 10) {
// result += 'less than 10';
// } else {
// result += 'greater than 10';
// }

// Rewrite if using the ternary/conditional operator '?'.
let a = 2, b = 3;
let result = `${a} + ${b} is ` + 
((a + b < 10) ? 'less than 10' : 'greater than 10');


// Test it with different values for a and b.
let a = 4, b = 7;
// 4 + 7 is greater than 10

// What does += do? The += operator is a shorthand for concatenation. 