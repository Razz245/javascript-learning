
/*
Chapter 02
Statements, Syntax & Comments
*/


// 01. JavaScript Statements

let name = "Eli";
let age = 36;

console.log(name);
console.log(age);


// 02. Multiple Statements

let x = 10;
let y = 20;

let sum = x + y;

console.log(sum);


// 03. Semicolon

let a = 5;
let b = 15;

console.log(a + b);


// 04. Single-line Comment

// This is a single-line comment


// 05. Multi-line Comment

/*
This is a multi-line comment.
We can write multiple lines here.
*/


// 06. Code Block

if (age >= 18) {

    console.log("You are an adult");

}


// 07. Expression

let result = 10 + 20;


// 08. DOM Manipulation

document.getElementById("statement").innerHTML =
    "Statement executed successfully";

document.getElementById("syntax").innerHTML =
    "Syntax is the rule of writing code";

document.getElementById("comments").innerHTML =
    "Comments explain the code";

document.getElementById("result").innerHTML =
    "Total Result: " + result;


// 09. End of Chapter 02
console.log("Chapter 02 Completed");
