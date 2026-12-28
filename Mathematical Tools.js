//The Common Operators are
// Addition (+), 
// Subtraction (-), 
// Multiplication (*),
//  Division (/),
//  Exponentiation (**),is used to raise a number to the power of another number. 
// For example, 2 ** 3 equals 8 (2 raised to the power of 3).
//  Modulus (%) is the remainder of a division operation
//Floor Division (//) is the division of two numbers rounded down to the nearest integer.
//Ceiling Division (//) is the division of two numbers rounded up to the nearest integer.
//square root (√) is the value that, when multiplied by itself, gives the original number.
//  In JavaScript, you can calculate the square root using the Math.sqrt() function. 
// For example, Math.sqrt(16) equals 4.

//Example:

let a = 10;
let b = 3;
let addition = a + b; // 13
let subtraction = a - b; // 7
let multiplication = a * b; // 30
let division = a / b; // 3.333...
let exponentiation = a ** b; // 1000
let modulus = a % b; // 1
let floorDivision = Math.floor(a / b); // 3 (Floor Division)
let ceilingDivision = Math.ceil(a / b); // 4 (Ceiling Division)
console.log("Addition:", addition);
console.log("Subtraction:", subtraction);
console.log("Multiplication:", multiplication);
console.log("Division:", division);
console.log("Exponentiation:", exponentiation);
console.log("Modulus:", modulus);
console.log("Floor Division:", Math.floor(a / b));
console.log("Ceiling Division:", Math.ceil(a / b));