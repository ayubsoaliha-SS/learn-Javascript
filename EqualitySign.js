//there are no equality sign using  in the code are as follows:-

//1 Greater than (>) : This operator checks if the value on the left is greater than 
// the value on the right.It returns true if the left value is greater, otherwise false.

// 2 Less than (<) : This operator checks if the value on the left is less than
// the value on the right.It returns true if the left value is less, otherwise false.

//3 Greater than or equal to (>=) : This operator checks if the value on the left is
// greater than or equal to the value on the right.It returns true if the left value is
 //   greater than or equal, otherwise false.

//4 Less than or equal to (<=) : This operator checks if the value on the left is
// less than or equal to the value on the right.It returns true if the left value is
// less than or equal, otherwise false.

//5 Equality (==) : This operator checks if the value on the left is equal to the value
// on the right.It returns true if both values are equal, otherwise false.

//6 Strict Equality (===) : This operator checks if the value on the left is equal to
// the value on the right and also checks if both values are of the same type.It returns
// true if both values are equal and of the same type, otherwise false.

//7 Inequality (!=) : This operator checks if the value on the left is not equal to the
// value on the right.It returns true if both values are not equal, otherwise false.

//8 Strict Inequality (!==) : This operator checks if the value on the left is not equal
// to the value on the right and also checks if both values are of different types.It
// returns true if both values are not equal and of different types, otherwise false.

//9 Logical AND (&&) : This operator checks if both conditions on the left 
// and right are true.
// It returns true if both conditions are true, otherwise false.

//10 Logical OR (||) : This operator checks if at least one of the conditions on the 
// left or right is true.
// It returns true if at least one condition is true, otherwise false.

//11 Logical NOT (!) : This operator negates the condition on its right.It returns true
// if the condition is false, and false if the condition is true.

//12 Ternary Operator (condition ? expr1 : expr2) : This operator evaluates a condition
// and returns expr1 if the condition is true, or expr2 if the condition is false.

//13 Nullish Coalescing Operator (??) : This operator returns the right-hand operand
// when the left-hand operand is null or undefined, otherwise it returns the left-hand operand.

//14 Optional Chaining Operator (?.) : This operator allows you to access properties of an
// object without causing an error if the object is null or undefined.It returns undefined
// if the object is null or undefined, otherwise it returns the value of the property.

// Examples of all the above operators:
let a = 10;
let b = 20;
let c = 10;
console.log(a > b); // Output: false
console.log(a < b); // Output: true
console.log(a >= c); // Output: true
console.log(a <= b); // Output: true
console.log(a == c); // Output: true
console.log(a === c); // Output: true
console.log(a != b); // Output: true
console.log(a !== b); // Output: true
console.log(a && b); // Output: 20 (truthy value of b)
console.log(a || b); // Output: 10 (truthy value of a)
console.log(!a); // Output: false (negation of truthy value a)
console.log(a > b ? "a is greater than b" : "a is not greater than b"); 
// Output: a is not greater than b
console.log(a ?? b); // Output: 10 (a is not null or undefined)
console.log(a?.toString()); // Output: "10" (a is not null or undefined)
console.log(undefined?.toString()); // Output: undefined (undefined is null or undefined)
console.log(null?.toString()); // Output: undefined (null is null or undefined)
