
/*
Chapter 03
JavaScript Operators
*/


// 01. Arithmetic Operators

let a = 10;
let b = 3;

let addition = a + b;
let subtraction = a - b;
let multiplication = a * b;
let division = a / b;
let modulus = a % b;
let exponentiation = a ** b;

console.log("Addition:", addition);
console.log("Subtraction:", subtraction);
console.log("Multiplication:", multiplication);
console.log("Division:", division);
console.log("Modulus:", modulus);
console.log("Exponentiation:", exponentiation);

document.getElementById("arithmetic").innerHTML =
    "Addition: " + addition +
    "<br>Subtraction: " + subtraction +
    "<br>Multiplication: " + multiplication +
    "<br>Division: " + division +
    "<br>Modulus: " + modulus +
    "<br>Exponentiation: " + exponentiation;


// 02. Assignment Operators

let x = 10;

x += 5;
console.log("After += :", x);

x -= 3;
console.log("After -= :", x);

x *= 2;
console.log("After *= :", x);

x /= 4;
console.log("After /= :", x);

document.getElementById("assignment").innerHTML =
    "Final value of x: " + x;


// 03. Comparison Operators

let num1 = 10;
let num2 = 20;

let equal = (num1 == num2);
let strictEqual = (num1 === num2);
let notEqual = (num1 != num2);
let greater = (num1 > num2);
let less = (num1 < num2);
let greaterEqual = (num1 >= num2);
let lessEqual = (num1 <= num2);

console.log("Equal:", equal);
console.log("Strict Equal:", strictEqual);
console.log("Not Equal:", notEqual);
console.log("Greater:", greater);
console.log("Less:", less);
console.log("Greater or Equal:", greaterEqual);
console.log("Less or Equal:", lessEqual);

document.getElementById("comparison").innerHTML =
    "10 == 20 : " + equal +
    "<br>10 === 20 : " + strictEqual +
    "<br>10 != 20 : " + notEqual +
    "<br>10 > 20 : " + greater +
    "<br>10 < 20 : " + less +
    "<br>10 >= 20 : " + greaterEqual +
    "<br>10 <= 20 : " + lessEqual;


// 04. Logical Operators

let age = 25;
let hasID = true;

let canEnter = (age >= 18 && hasID);
let isChild = (age < 18 || hasID == false);
let denied = !hasID;

console.log("Can Enter:", canEnter);
console.log("Is Child:", isChild);
console.log("Denied:", denied);

document.getElementById("logical").innerHTML =
    "Can Enter: " + canEnter +
    "<br>Is Child: " + isChild +
    "<br>Denied: " + denied;


// 05. Increment & Decrement

let count = 5;

count++;
console.log("After Increment:", count);

count--;
console.log("After Decrement:", count);

document.getElementById("increment").innerHTML =
    "Final Count: " + count;


// 06. String Concatenation

let firstName = "Jhon";
let lastName = "Doe";

let fullName = firstName + " " + lastName;

console.log("Full Name:", fullName);

document.getElementById("string").innerHTML =
    "Full Name: " + fullName;


// 07. Operator Precedence

let result1 = 10 + 5 * 2;
let result2 = (10 + 5) * 2;

console.log("Without Parentheses:", result1);
console.log("With Parentheses:", result2);

document.getElementById("precedence").innerHTML =
    "10 + 5 * 2 = " + result1 +
    "<br>(10 + 5) * 2 = " + result2;


// 08. Final Result

document.getElementById("finalResult").innerHTML =
    "Chapter 03 Completed Successfully";
