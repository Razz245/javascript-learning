
"use strict";

/*
============================================================
JAVASCRIPT CHAPTER 05
CONDITIONAL STATEMENTS
BEGINNER TO ADVANCED
============================================================

Topics:
01. Introduction
02. if Statement
03. if...else
04. else if
05. Comparison Operators
06. Logical Operators
07. Nested if
08. switch
09. Ternary Operator
10. Truthy and Falsy
11. Short-Circuit Evaluation
12. Operator Precedence
13. Practical Examples
14. Common Mistakes
15. Best Practices
16. Interactive Practice
============================================================
*/


// ==========================================================
// 01. OUTPUT HELPER FUNCTION
// ==========================================================

// This function displays text inside an HTML element.
// elementId = HTML element ID
// message = Text to display

function showOutput(elementId, message) {

    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }

}


// ==========================================================
// 02. INTRODUCTION TO CONDITIONAL STATEMENTS
// ==========================================================

// A condition evaluates to true or false.

let introAge = 20;

let introCondition = introAge >= 18;

let introMessage = "";

introMessage += "Age: " + introAge + "\n";
introMessage += "Condition: age >= 18\n";
introMessage += "Result: " + introCondition;

showOutput("introOutput", introMessage);


// ==========================================================
// 03. IF STATEMENT
// ==========================================================

// if executes a block only when the condition is true.

let ifAge = 25;

let ifMessage = "";

if (ifAge >= 18) {

    ifMessage = "You are an adult.";

}

showOutput("ifOutput", ifMessage);


// Additional if example

let temperature = 35;

if (temperature > 30) {

    console.log("It is hot outside.");

}


// ==========================================================
// 04. IF...ELSE STATEMENT
// ==========================================================

// else executes when the if condition is false.

let studentAge = 16;

let ifElseMessage = "";

if (studentAge >= 18) {

    ifElseMessage = "You are an Adult.";

} else {

    ifElseMessage = "You are a Minor.";

}

showOutput("ifElseOutput", ifElseMessage);


// ==========================================================
// 05. IF...ELSE IF...ELSE STATEMENT
// ==========================================================

// Multiple conditions are checked from top to bottom.

let marks = 78;

let grade = "";

if (marks >= 80) {

    grade = "A+";

} else if (marks >= 70) {

    grade = "A";

} else if (marks >= 60) {

    grade = "A-";

} else if (marks >= 50) {

    grade = "B";

} else if (marks >= 40) {

    grade = "C";

} else if (marks >= 33) {

    grade = "D";

} else {

    grade = "F";

}

let gradeMessage = "";

gradeMessage += "Student Marks: " + marks + "\n";
gradeMessage += "Student Grade: " + grade + "\n";

gradeMessage += "Status: " +
    (marks >= 33 ? "PASS" : "FAIL");

showOutput("elseIfOutput", gradeMessage);


// ==========================================================
// 06. COMPARISON OPERATORS
// ==========================================================

// Comparison operators return Boolean values.

let a = 10;
let b = 20;

let comparisonMessage = "";

comparisonMessage += "10 > 5 = " + (10 > 5) + "\n";
comparisonMessage += "10 < 5 = " + (10 < 5) + "\n";

comparisonMessage += "10 >= 10 = " + (10 >= 10) + "\n";

comparisonMessage += "10 <= 5 = " + (10 <= 5) + "\n";

comparisonMessage += "10 === 10 = " + (10 === 10) + "\n";

comparisonMessage += "10 === '10' = " + (10 === "10") + "\n";

comparisonMessage += "10 !== '10' = " + (10 !== "10") + "\n";

comparisonMessage += "A < B = " + (a < b);

showOutput("comparisonOutput", comparisonMessage);


// ==========================================================
// 07. LOGICAL OPERATORS
// ==========================================================

// AND (&&): All conditions must be true.
// OR (||): At least one condition must be true.
// NOT (!): Reverses a Boolean result.

let drivingAge = 25;

let hasLicense = true;

let logicalMessage = "";


// AND example

if (drivingAge >= 18 && hasLicense === true) {

    logicalMessage += "AND: You can drive.\n";

}


// OR example

let isWeekend = false;

let isHoliday = true;

if (isWeekend || isHoliday) {

    logicalMessage += "OR: Today is a day off.\n";

}


// NOT example

let isLoggedIn = false;

if (!isLoggedIn) {

    logicalMessage += "NOT: Please login first.";

}

showOutput("logicalOutput", logicalMessage);


// ==========================================================
// 08. NESTED IF STATEMENT
// ==========================================================

// An if statement inside another if statement.

let visitorAge = 22;

let visitorHasID = true;

let nestedMessage = "";

if (visitorAge >= 18) {

    nestedMessage += "Age verification: Passed.\n";

    if (visitorHasID === true) {

        nestedMessage += "ID verification: Passed.\n";

        nestedMessage += "Entry Allowed.";

    } else {

        nestedMessage += "ID verification: Failed.\n";

        nestedMessage += "ID is required.";

    }

} else {

    nestedMessage += "Age verification: Failed.\n";

    nestedMessage += "Entry Denied.";

}

showOutput("nestedOutput", nestedMessage);


// ==========================================================
// 09. SWITCH STATEMENT
// ==========================================================

// switch compares one expression against case values.
// break exits the switch.
// default runs when no case matches.

let day = 3;

let dayName = "";

switch (day) {

    case 1:

        dayName = "Monday";

        break;


    case 2:

        dayName = "Tuesday";

        break;


    case 3:

        dayName = "Wednesday";

        break;


    case 4:

        dayName = "Thursday";

        break;


    case 5:

        dayName = "Friday";

        break;


    case 6:

        dayName = "Saturday";

        break;


    case 7:

        dayName = "Sunday";

        break;


    default:

        dayName = "Invalid Day Number";

}

let switchMessage = "";

switchMessage += "Day Number: " + day + "\n";
switchMessage += "Day Name: " + dayName;

showOutput("switchOutput", switchMessage);


// ==========================================================
// 10. TERNARY OPERATOR
// ==========================================================

// Syntax:
// condition ? valueIfTrue : valueIfFalse;

let ternaryAge = 20;

let ternaryResult =
    ternaryAge >= 18 ? "Adult" : "Minor";

let ternaryMessage = "";

ternaryMessage += "Age: " + ternaryAge + "\n";
ternaryMessage += "Result: " + ternaryResult;

showOutput("ternaryOutput", ternaryMessage);


// ==========================================================
// 11. TRUTHY AND FALSY VALUES
// ==========================================================

// Falsy values:
// false, 0, -0, 0n, "", null, undefined, NaN

// Other values are generally truthy.

let username = "";

let truthyMessage = "";

if (username) {

    truthyMessage += "Username exists.\n";

} else {

    truthyMessage += "Username is empty.\n";

}


// Truthy examples

truthyMessage += "\nTruthy Values:\n";

truthyMessage += 'Boolean("Hello"): ' +
    Boolean("Hello") + "\n";

truthyMessage += "Boolean(100): " +
    Boolean(100) + "\n";

truthyMessage += "Boolean([]): " +
    Boolean([]) + "\n";

truthyMessage += "Boolean({}): " +
    Boolean({}) + "\n";


// Falsy examples

truthyMessage += "\nFalsy Values:\n";

truthyMessage += "Boolean(0): " +
    Boolean(0) + "\n";

truthyMessage += 'Boolean(""): ' +
    Boolean("") + "\n";

truthyMessage += "Boolean(null): " +
    Boolean(null) + "\n";

truthyMessage += "Boolean(undefined): " +
    Boolean(undefined) + "\n";

truthyMessage += "Boolean(NaN): " +
    Boolean(NaN);

showOutput("truthyOutput", truthyMessage);


// ==========================================================
// 12. SHORT-CIRCUIT EVALUATION
// ==========================================================

// OR returns the first truthy operand,
// or the last operand if none are truthy.

let shortUsername = "";

let displayName = shortUsername || "Guest";


// AND returns the first falsy operand,
// or the last operand if all are truthy.

let loggedIn = true;

let welcomeMessage =
    loggedIn && "Welcome back!";


// Nullish coalescing returns the right operand
// only when the left operand is null or undefined.

let optionalUsername = "";

let nullishResult =
    optionalUsername ?? "Guest";

let shortCircuitMessage = "";

shortCircuitMessage += "OR Result: " +
    displayName + "\n";

shortCircuitMessage += "AND Result: " +
    welcomeMessage + "\n";

shortCircuitMessage += "Nullish Result: " +
    JSON.stringify(nullishResult) + "\n";

shortCircuitMessage += "\nDifference:\n";

shortCircuitMessage += '"" || "Guest" = ' +
    ("" || "Guest") + "\n";

shortCircuitMessage += '"" ?? "Guest" = ' +
    JSON.stringify("" ?? "Guest");

showOutput("shortCircuitOutput", shortCircuitMessage);


// ==========================================================
// 13. OPERATOR PRECEDENCE
// ==========================================================

// AND (&&) has higher precedence than OR (||).

let precedenceA = true;

let precedenceB = false;

let precedenceC = false;

let precedenceResult =
    precedenceA || precedenceB && precedenceC;

let groupedResult =
    (precedenceA || precedenceB) && precedenceC;

let precedenceMessage = "";

precedenceMessage += "true || false && false\n";

precedenceMessage += "Result: " +
    precedenceResult + "\n\n";

precedenceMessage += "(true || false) && false\n";

precedenceMessage += "Result: " +
    groupedResult + "\n";

precedenceMessage += "\nParentheses make complex conditions clearer.";

showOutput("precedenceOutput", precedenceMessage);


// ==========================================================
// 14. PRACTICAL EXAMPLES
// ==========================================================


// PRACTICAL 01: Positive, Negative or Zero

let number = -8;

let numberResult = "";

if (number > 0) {

    numberResult = "Positive Number";

} else if (number < 0) {

    numberResult = "Negative Number";

} else {

    numberResult = "Zero";

}


// PRACTICAL 02: Login Validation

let loginUsername = "admin";

let loginPassword = "12345";

let loginResult = "";

if (
    loginUsername === "admin" &&
    loginPassword === "12345"
) {

    loginResult = "Login Successful";

} else {

    loginResult = "Invalid Credentials";

}


// PRACTICAL 03: Even or Odd

let evenOddNumber = 14;

let evenOddResult = "";

if (evenOddNumber % 2 === 0) {

    evenOddResult = "Even Number";

} else {

    evenOddResult = "Odd Number";

}


// PRACTICAL 04: Age Category

let categoryAge = 36;

let ageCategory = "";

if (categoryAge < 13) {

    ageCategory = "Child";

} else if (categoryAge < 20) {

    ageCategory = "Teenager";

} else if (categoryAge < 60) {

    ageCategory = "Adult";

} else {

    ageCategory = "Senior Citizen";

}


// PRACTICAL 05: Electricity Consumption

let units = 150;

let consumption = "";

if (units < 0) {

    consumption = "Invalid unit value";

} else if (units <= 100) {

    consumption = "Low Consumption";

} else if (units <= 200) {

    consumption = "Medium Consumption";

} else {

    consumption = "High Consumption";

}


// Display all practical results.

let practicalMessage = "";

practicalMessage += "01. Number Checking\n";

practicalMessage += "Number: " + number + "\n";

practicalMessage += "Result: " + numberResult + "\n\n";


practicalMessage += "02. Login Validation\n";

practicalMessage += "Username: " + loginUsername + "\n";

practicalMessage += "Result: " + loginResult + "\n\n";


practicalMessage += "03. Even or Odd\n";

practicalMessage += "Number: " + evenOddNumber + "\n";

practicalMessage += "Result: " + evenOddResult + "\n\n";


practicalMessage += "04. Age Category\n";

practicalMessage += "Age: " + categoryAge + "\n";

practicalMessage += "Category: " + ageCategory + "\n\n";


practicalMessage += "05. Electricity Consumption\n";

practicalMessage += "Units: " + units + "\n";

practicalMessage += "Category: " + consumption;


showOutput("practicalOutput", practicalMessage);


// ==========================================================
// 15. COMMON MISTAKES
// ==========================================================

// Mistake 01:
// Assignment (=) is not comparison.
// Use === for strict comparison.

let mistakeAge = 18;

let mistakeMessage = "";

if (mistakeAge === 18) {

    mistakeMessage += "Strict comparison is correct.\n";

}


// Mistake 02:
// Different data types are not strictly equal.

if (10 === "10") {

    mistakeMessage += "Equal";

} else {

    mistakeMessage += "10 and '10' are not strictly equal.\n";

}


// Mistake 03:
// Always arrange grading conditions correctly.

let mistakeMarks = 90;

let mistakeGrade = "";

if (mistakeMarks >= 80) {

    mistakeGrade = "A+";

} else if (mistakeMarks >= 33) {

    mistakeGrade = "Pass";

} else {

    mistakeGrade = "Fail";

}

mistakeMessage += "\nCorrect Grade Order Result: " +
    mistakeGrade;


// Mistake 04:
// switch may fall through without break.

let fallThroughValue = 1;

let fallThroughMessage = "";

switch (fallThroughValue) {

    case 1:

        fallThroughMessage = "Case 1 executed.";

        break;

    default:

        fallThroughMessage = "Default case.";

}

mistakeMessage += "\n\nSwitch: " + fallThroughMessage;

showOutput("mistakesOutput", mistakeMessage);


// ==========================================================
// 16. BEST PRACTICES
// ==========================================================

let bestMessage = "";

bestMessage += "1. Prefer === instead of ==.\n";

bestMessage += "2. Keep conditions readable.\n";

bestMessage += "3. Use meaningful variable names.\n";

bestMessage += "4. Use braces for code blocks.\n";

bestMessage += "5. Avoid unnecessary nested conditions.\n";

bestMessage += "6. Put specific conditions before general ones.\n";

bestMessage += "7. Use switch for fixed-value comparisons.\n";

bestMessage += "8. Use ternary for simple decisions.\n";

bestMessage += "9. Validate user input before processing.\n";

bestMessage += "10. Use parentheses for complex conditions.";

showOutput("bestOutput", bestMessage);


// ==========================================================
// 17. INTERACTIVE STUDENT GRADING SYSTEM
// ==========================================================

// Get HTML elements.

const marksInput =
    document.getElementById("marksInput");

const checkMarksButton =
    document.getElementById("checkMarksButton");

const clearMarksButton =
    document.getElementById("clearMarksButton");

const marksOutput =
    document.getElementById("marksOutput");


// Function to calculate grade.

function checkStudentGrade() {

    // Read input as a string.

    const inputValue = marksInput.value.trim();


    // Validate empty input.

    if (inputValue === "") {

        marksOutput.textContent =
            "Please enter your marks.";

        return;

    }


    // Convert input string into a number.

    const studentMarks = Number(inputValue);


    // Validate number.

    if (!Number.isFinite(studentMarks)) {

        marksOutput.textContent =
            "Please enter a valid number.";

        return;

    }


    // Validate marks range.

    if (
        studentMarks < 0 ||
        studentMarks > 100
    ) {

        marksOutput.textContent =
            "Invalid Marks! Enter between 0 and 100.";

        return;

    }


    // Calculate grade using conditions.

    let studentGrade = "";

    if (studentMarks >= 80) {

        studentGrade = "A+";

    } else if (studentMarks >= 70) {

        studentGrade = "A";

    } else if (studentMarks >= 60) {

        studentGrade = "A-";

    } else if (studentMarks >= 50) {

        studentGrade = "B";

    } else if (studentMarks >= 40) {

        studentGrade = "C";

    } else if (studentMarks >= 33) {

        studentGrade = "D";

    } else {

        studentGrade = "F";

    }


    // Determine pass or fail.

    const status =
        studentMarks >= 33 ? "PASS" : "FAIL";


    // Display final result.

    let resultMessage = "";

    resultMessage += "Student Marks: " +
        studentMarks + "\n";

    resultMessage += "Student Grade: " +
        studentGrade + "\n";

    resultMessage += "Result: " + status;


    marksOutput.textContent = resultMessage;

}


// ==========================================================
// 18. EVENT LISTENERS
// ==========================================================

// Check Grade button.

checkMarksButton.addEventListener(
    "click",
    checkStudentGrade
);


// Clear button.

clearMarksButton.addEventListener("click", function () {

    marksInput.value = "";

    marksOutput.textContent =
        "Your result will appear here.";

});


// Press Enter to check the grade.

marksInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        checkStudentGrade();

    }

});


// ==========================================================
// 19. CHAPTER COMPLETION MESSAGE
// ==========================================================

console.log("====================================");

console.log("JAVASCRIPT CHAPTER 05 COMPLETED");

console.log("Topic: Conditional Statements");

console.log("Level: Beginner to Advanced");

console.log("====================================");
