
// ==================================
// JavaScript Learning - Day 01
// Topic: Variables and Data Types
// ==================================


// 1. Variables

let name = "John Doe";
let age = 36;
let city = "New York";
let profession = "Software Engineer";


// 2. Boolean

let isLearningJavaScript = true;


// 3. Output in Console

console.log("My Name:", name);
console.log("My Age:", age);
console.log("My City:", city);
console.log("My Profession:", profession);
console.log("Learning JavaScript:", isLearningJavaScript);


// 4. Data Types

console.log("Name Type:", typeof name);
console.log("Age Type:", typeof age);
console.log("City Type:", typeof city);
console.log("Learning Type:", typeof isLearningJavaScript);


// 5. Display Data on Website

document.getElementById("name").innerHTML = "Name: " + name;

document.getElementById("age").innerHTML = "Age: " + age;

document.getElementById("city").innerHTML = "City: " + city;

document.getElementById("profession").innerHTML = "Profession: " + profession;


// 6. Change Heading Color

document.getElementById("heading").style.color = "blue";
