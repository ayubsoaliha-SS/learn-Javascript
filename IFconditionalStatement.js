// if  Declaration
//if (condition) {
 //statements
//}

Examples:
//1
console.log("Example of if statement:");
if (true) {
    console.log("This will be executed because the condition is true.");
}
console.log("This will always be executed because it is outside the if statement.");

//2
console.log("Example of if statement:");
if (false) {
    console.log("This will be executed because the condition is true.");
}
console.log("This will always be executed because it is outside the if statement.");

//3
console.log("Before Code Execution");
let exp= 5 > 3;
if(exp){
    console.log("5 is greater than 3")
}
console.log("After Code execution")

//4
console.log("Before Code Execution");
if(5 > 3){
    console.log("5 is greater than 3")
}
console.log("After Code execution")

//5
console.log("Before Code Execution");
if(5 > 3 || 2 > 4){
    console.log("5 is greater than 3 or 2 is greater than 4")
}
console.log("After Code execution")

