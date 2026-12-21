
// ============================================================
// JAVASCRIPT MASTERY
// DAY 02 | CHAPTER 04
// TYPE CONVERSION & TYPE COERCION
// ============================================================
//
// Learning Level: Beginner to Advanced
//
// Topics:
// 01. Data Types
// 02. Type Conversion
// 03. String Conversion
// 04. Number Conversion
// 05. Boolean Conversion
// 06. parseInt() and parseFloat()
// 07. Truthy and Falsy Values
// 08. Type Coercion
// 09. Arithmetic Coercion
// 10. String Concatenation
// 11. Comparison Coercion
// 12. Equality Operators
// 13. Null and Undefined
// 14. NaN and Number Methods
// 15. Array Conversion
// 16. Object Conversion
// 17. Advanced Conversion Rules
// 18. Common Mistakes
// 19. Best Practices
// 20. Practical Programming
//
// ============================================================


// ============================================================
// 01. INTRODUCTION TO DATA TYPES
// ============================================================

// JavaScript has seven primitive data types:
//
// 1. String
// 2. Number
// 3. BigInt
// 4. Boolean
// 5. Undefined
// 6. Null
// 7. Symbol
//
// Arrays, Objects and Functions are non-primitive values.
// Functions are callable objects.

console.log("========== 01. DATA TYPES ==========");

let studentName = "Alex";
let studentAge = 25;
let studentScore = 85.5;
let isLearning = true;
let largeNumber = 100n;
let emptyValue = null;
let notAssigned;
let uniqueId = Symbol("student");

console.log(typeof studentName);
console.log(typeof studentAge);
console.log(typeof studentScore);
console.log(typeof isLearning);
console.log(typeof largeNumber);
console.log(typeof emptyValue);
console.log(typeof notAssigned);
console.log(typeof uniqueId);

// typeof null returns "object" due to a historical quirk.
// Null is actually a primitive value.


// ============================================================
// 02. TYPE CONVERSION
// ============================================================

// Type Conversion means changing one data type
// into another data type.
//
// Explicit Conversion:
// Programmer manually converts the value.
//
// Implicit Conversion / Type Coercion:
// JavaScript automatically converts the value.

console.log("========== 02. TYPE CONVERSION ==========");

let originalValue = "100";

let convertedValue = Number(originalValue);

console.log("Original:", originalValue);
console.log("Original Type:", typeof originalValue);

console.log("Converted:", convertedValue);
console.log("Converted Type:", typeof convertedValue);


// ============================================================
// 03. STRING CONVERSION
// ============================================================

// String() converts a value into a String.
//
// Syntax:
// String(value);

console.log("========== 03. STRING CONVERSION ==========");

let numberToString = 500;
let booleanToString = true;
let nullToString = null;
let undefinedToString;
let bigIntToString = 100n;

let resultString1 = String(numberToString);
let resultString2 = String(booleanToString);
let resultString3 = String(nullToString);
let resultString4 = String(undefinedToString);
let resultString5 = String(bigIntToString);

console.log(resultString1, typeof resultString1);
console.log(resultString2, typeof resultString2);
console.log(resultString3, typeof resultString3);
console.log(resultString4, typeof resultString4);
console.log(resultString5, typeof resultString5);


// ============================================================
// 04. NUMBER CONVERSION
// ============================================================

// Number() converts a value into a Number.
//
// Invalid numeric strings generally return NaN.

console.log("========== 04. NUMBER CONVERSION ==========");

let numericText = "250";
let decimalText = "25.75";
let emptyText = "";
let spacesText = "   ";
let invalidText = "Hello";

console.log(Number(numericText));  // 250
console.log(Number(decimalText)); // 25.75
console.log(Number(emptyText));   // 0
console.log(Number(spacesText));  // 0
console.log(Number(invalidText)); // NaN

console.log(Number(true));        // 1
console.log(Number(false));       // 0

console.log(Number(null));        // 0
console.log(Number(undefined));   // NaN

console.log(Number("0xFF"));      // 255
console.log(Number("0b10"));      // 2
console.log(Number("0o10"));      // 8

// Number() converts the entire string.
// Number("250px") returns NaN.


// ============================================================
// 05. BOOLEAN CONVERSION
// ============================================================

// Boolean() converts a value into true or false.

console.log("========== 05. BOOLEAN CONVERSION ==========");

console.log(Boolean(1));          // true
console.log(Boolean(0));          // false

console.log(Boolean("Hello"));    // true
console.log(Boolean(""));         // false

console.log(Boolean(true));       // true
console.log(Boolean(false));      // false

console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false

console.log(Boolean(NaN));        // false

console.log(Boolean([]));         // true
console.log(Boolean({}));         // true

// "false" is a non-empty String, so it is truthy.
// [] and {} are truthy.


// ============================================================
// 06. PARSEINT() AND PARSEFLOAT()
// ============================================================

// parseInt() extracts an integer from a string.
// parseFloat() extracts a floating-point number.
//
// Syntax:
// parseInt(value, radix);
// parseFloat(value);

console.log("========== 06. PARSING NUMBERS ==========");

let decimalValue = "150.75";

console.log(parseInt(decimalValue));    // 150
console.log(parseFloat(decimalValue));  // 150.75

console.log(parseInt("250px"));         // 250
console.log(parseFloat("45.90kg"));     // 45.9

console.log(parseInt("Hello250"));      // NaN
console.log(parseFloat("Hello25"));     // NaN

console.log(parseInt("101", 2));        // 5
console.log(parseInt("FF", 16));        // 255

// Number("250px") returns NaN.
// parseInt("250px") returns 250.
//
// Parsing does not validate the entire input.


// ============================================================
// 07. TRUTHY AND FALSY VALUES
// ============================================================

// Standard falsy values:
//
// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

console.log("========== 07. TRUTHY AND FALSY ==========");

let falsyValues = [
    false,
    0,
    -0,
    0n,
    "",
    null,
    undefined,
    NaN
];

console.log("FALSY VALUES:");

falsyValues.forEach(function(value) {
    console.log(value, "=>", Boolean(value));
});

// Truthy examples

let truthyValues = [
    true,
    1,
    -1,
    "Hello",
    "0",
    "false",
    [],
    {},
    function() {}
];

console.log("TRUTHY VALUES:");

truthyValues.forEach(function(value) {
    console.log(value, "=>", Boolean(value));
});

// Practical Condition

let username = "";

if (username) {
    console.log("Welcome", username);
} else {
    console.log("Username is empty");
}


// ============================================================
// 08. TYPE COERCION
// ============================================================

// JavaScript automatically converts values.
//
// String + Number = String
// String - Number = Number
//
// The + operator can perform addition
// or string concatenation.

console.log("========== 08. TYPE COERCION ==========");

let stringNumber = "10";
let normalNumber = 20;

let addition = stringNumber + normalNumber;
let subtraction = stringNumber - normalNumber;

console.log(addition);         // "1020"
console.log(typeof addition);  // string

console.log(subtraction);      // -10
console.log(typeof subtraction); // number


// ============================================================
// 09. ARITHMETIC COERCION
// ============================================================

// Arithmetic operators other than + generally
// convert numeric strings into numbers.

console.log("========== 09. ARITHMETIC COERCION ==========");

let a = "15";
let b = 5;

console.log(a + b);   // "155"
console.log(a - b);   // 10
console.log(a * b);   // 75
console.log(a / b);   // 3
console.log(a % b);   // 0
console.log(a ** b);  // 759375


// ============================================================
// 10. STRING CONCATENATION
// ============================================================

// Concatenation means joining strings.

console.log("========== 10. STRING CONCATENATION ==========");

let firstName = "Java";
let secondName = "Script";

console.log(firstName + secondName);
// JavaScript

console.log("Age: " + 25);
// Age: 25

console.log("Total: " + 100 + 50);
// Total: 10050

console.log("Total: " + (100 + 50));
// Total: 150

// Template Literals

let productName = "Laptop";
let productPrice = 50000;

console.log(`${productName} price is ${productPrice}`);


// ============================================================
// 11. COMPARISON COERCION
// ============================================================

// Relational operators:
//
// >  Greater than
// <  Less than
// >= Greater than or equal
// <= Less than or equal
//
// If both operands are strings,
// comparison is lexicographical.
// Otherwise, numeric conversion may occur.

console.log("========== 11. COMPARISON COERCION ==========");

console.log("10" > 5);       // true
console.log("10" < 20);      // true

console.log("10" > "2");     // false

console.log("10" > 2);       // true

console.log(100 >= "100");   // true
console.log(5 <= "10");      // true


// ============================================================
// 12. EQUALITY OPERATORS
// ============================================================

// ==  Loose equality
// === Strict equality
// !=  Loose inequality
// !== Strict inequality

console.log("========== 12. EQUALITY OPERATORS ==========");

console.log(10 == "10");     // true
console.log(10 === "10");    // false

console.log(10 != "10");     // false
console.log(10 !== "10");    // true

console.log(true == 1);      // true
console.log(true === 1);     // false

console.log(null == undefined);   // true
console.log(null === undefined);  // false

// Prefer === and !== for predictable comparisons.


// ============================================================
// 13. NULL AND UNDEFINED
// ============================================================

// Undefined:
// A variable declared without an assigned value.
//
// Null:
// An intentional absence of a value.

console.log("========== 13. NULL AND UNDEFINED ==========");

let firstValue;
let secondValue = null;

console.log(firstValue);      // undefined
console.log(secondValue);     // null

console.log(Number(firstValue));  // NaN
console.log(Number(secondValue)); // 0

console.log(typeof firstValue);   // undefined
console.log(typeof secondValue);  // object

// typeof null === "object" is a historical quirk.


// ============================================================
// 14. NaN AND NUMBER METHODS
// ============================================================

// NaN means Not-a-Number.
// It represents an invalid numeric result.

console.log("========== 14. NaN AND NUMBER METHODS ==========");

let invalidNumber = Number("Hello");

console.log(invalidNumber);           // NaN
console.log(typeof invalidNumber);    // number

console.log(Number.isNaN(invalidNumber)); // true

console.log(Number.isFinite(100));       // true
console.log(Number.isFinite(Infinity));  // false
console.log(Number.isFinite(NaN));       // false

console.log(Number.isInteger(25));       // true
console.log(Number.isInteger(25.5));     // false

console.log(Number.isSafeInteger(100));  // true

console.log(NaN === NaN);                // false
console.log(Object.is(NaN, NaN));        // true


// ============================================================
// 15. ARRAY CONVERSION
// ============================================================

// Arrays are objects.
// Their primitive conversion often uses
// their string representation.

console.log("========== 15. ARRAY CONVERSION ==========");

let emptyArray = [];
let singleArray = [10];
let multipleArray = [10, 20, 30];

console.log(String(emptyArray));      // ""
console.log(Number(emptyArray));      // 0

console.log(String(singleArray));     // "10"
console.log(Number(singleArray));     // 10

console.log(String(multipleArray));   // "10,20,30"
console.log(Number(multipleArray));   // NaN

console.log(Boolean([]));             // true
console.log(Boolean([0]));            // true


// ============================================================
// 16. OBJECT CONVERSION
// ============================================================

// Empty objects are truthy.
// Ordinary objects convert to a primitive string
// through their default conversion behavior.

console.log("========== 16. OBJECT CONVERSION ==========");

let emptyObject = {};

console.log(String(emptyObject));    // "[object Object]"
console.log(Number(emptyObject));    // NaN
console.log(Boolean(emptyObject));   // true


// ============================================================
// 17. ADVANCED CONVERSION RULES
// ============================================================

// A. Unary Plus
// Converts a value into a Number.

console.log("========== 17. ADVANCED CONVERSION ==========");

console.log(+"50");       // 50
console.log(+"Hello");    // NaN
console.log(+"");         // 0

// B. Double NOT (!!)
// Converts a value into Boolean.

console.log(!!"Hello");   // true
console.log(!!0);         // false
console.log(!![]);        // true

// C. Logical OR (||)
// Uses the right operand when the left is falsy.

let usernameForOr = "";

console.log(usernameForOr || "Guest");
// Guest

// D. Nullish Coalescing (??)
// Uses the right operand only when left is null
// or undefined.

console.log(usernameForOr ?? "Guest");
// ""

let missingName = null;

console.log(missingName ?? "Guest");
// Guest

// E. BigInt Conversion

let largeValue = 100n;

console.log(String(largeValue));  // "100"
console.log(Number(largeValue));  // 100

// Converting very large BigInt to Number
// may lose precision.


// ============================================================
// 18. COMMON MISTAKES
// ============================================================

console.log("========== 18. COMMON MISTAKES ==========");

// Mistake 01:
// Assuming "false" is Boolean false.

console.log(Boolean("false")); // true

// Mistake 02:
// Assuming an empty array is falsy.

console.log(Boolean([])); // true

// Mistake 03:
// Assuming Number("") returns NaN.

console.log(Number("")); // 0

// Mistake 04:
// Assuming NaN equals itself.

console.log(NaN === NaN); // false

// Mistake 05:
// Assuming + always means addition.

console.log("5" + 5); // "55"

// Mistake 06:
// Using == without understanding coercion.

console.log(0 == false);  // true
console.log(0 === false); // false


// ============================================================
// 19. BEST PRACTICES
// ============================================================

// 1. Prefer explicit conversion when type matters.
// 2. Prefer === instead of ==.
// 3. Validate user input before calculations.
// 4. Use Number.isNaN() to check NaN.
// 5. Use Number.isFinite() for finite number validation.
// 6. Understand truthy and falsy values.
// 7. Avoid unnecessary implicit conversion.
// 8. Handle null and undefined deliberately.
// 9. Use meaningful variable names.
// 10. Keep calculations predictable.

console.log("========== 19. BEST PRACTICES ==========");

let userInput = "250";

let safeNumber = Number(userInput);

if (Number.isFinite(safeNumber)) {
    console.log("Valid Number:", safeNumber);
} else {
    console.log("Invalid Number");
}


// ============================================================
// 20. PRACTICAL PROGRAMMING
// ============================================================


// ------------------------------------------------------------
// PRACTICAL 01: PRODUCT PRICE CALCULATION
// ------------------------------------------------------------

// HTML form values are Strings.
// Convert them before numeric calculations.

console.log("========== PRACTICAL 01 ==========");

let productPrice = "450";
let productQuantity = "3";

let numericPrice = Number(productPrice);
let numericQuantity = Number(productQuantity);

let totalPrice = numericPrice * numericQuantity;

console.log("Product Price:", numericPrice);
console.log("Quantity:", numericQuantity);
console.log("Total Price:", totalPrice);


// ------------------------------------------------------------
// PRACTICAL 02: AGE VALIDATION
// ------------------------------------------------------------

console.log("========== PRACTICAL 02 ==========");

let ageInput = "25";
let age = Number(ageInput);

if (Number.isFinite(age) && age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}


// ------------------------------------------------------------
// PRACTICAL 03: SAFE CALCULATOR FUNCTION
// ------------------------------------------------------------

console.log("========== PRACTICAL 03 ==========");

function calculateTotal(price, quantity) {

    let numericPrice = Number(price);
    let numericQuantity = Number(quantity);

    if (
        !Number.isFinite(numericPrice) ||
        !Number.isFinite(numericQuantity)
    ) {
        return "Invalid input";
    }

    return numericPrice * numericQuantity;
}

console.log(calculateTotal("200", "4"));    // 800
console.log(calculateTotal("Hello", "4"));  // Invalid input


// ------------------------------------------------------------
// PRACTICAL 04: CHECK EMPTY INPUT
// ------------------------------------------------------------

// Whitespace-only strings are truthy.
// trim() removes surrounding whitespace.

console.log("========== PRACTICAL 04 ==========");

let emailInput = "   ";

if (emailInput.trim() === "") {
    console.log("Email is required");
} else {
    console.log("Email accepted");
}


// ------------------------------------------------------------
// PRACTICAL 05: FORM INPUT VALIDATION
// ------------------------------------------------------------

// Number("") returns 0.
// Check for empty input before Number conversion.

console.log("========== PRACTICAL 05 ==========");

function validateQuantity(input) {

    if (input.trim() === "") {
        return "Quantity is required";
    }

    let quantity = Number(input);

    if (!Number.isFinite(quantity)) {
        return "Enter a valid number";
    }

    if (quantity <= 0) {
        return "Quantity must be greater than zero";
    }

    return "Valid Quantity: " + quantity;
}

console.log(validateQuantity("5"));
console.log(validateQuantity(""));
console.log(validateQuantity("Hello"));
console.log(validateQuantity("-2"));


// ============================================================
// 21. HTML OUTPUT HELPER
// ============================================================

// This function displays results in HTML.
//
// textContent is used instead of innerHTML
// for plain text output.

function showOutput(elementId, content) {

    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = content;
    }
}


// ============================================================
// 22. HTML SECTION OUTPUTS
// ============================================================

// 01. Introduction

showOutput(
    "introOutput",
    "Original Value: " + originalValue +
    " | Type: " + typeof originalValue +
    "\nConverted Value: " + convertedValue +
    " | Type: " + typeof convertedValue
);


// 02. String Conversion

showOutput(
    "stringOutput",
    "Number to String: " + resultString1 +
    " | Type: " + typeof resultString1 +
    "\nBoolean to String: " + resultString2 +
    " | Type: " + typeof resultString2 +
    "\nNull to String: " + resultString3 +
    "\nUndefined to String: " + resultString4 +
    "\nBigInt to String: " + resultString5
);


// 03. Number Conversion

showOutput(
    "numberOutput",
    'Number("250"): ' + Number("250") +
    '\nNumber("25.75"): ' + Number("25.75") +
    '\nNumber(""): ' + Number("") +
    '\nNumber("Hello"): ' + Number("Hello") +
    "\nNumber(true): " + Number(true) +
    "\nNumber(false): " + Number(false) +
    "\nNumber(null): " + Number(null) +
    "\nNumber(undefined): " + Number(undefined)
);


// 04. Boolean Conversion

showOutput(
    "booleanOutput",
    "Boolean(0): " + Boolean(0) +
    "\nBoolean(1): " + Boolean(1) +
    '\nBoolean(""): ' + Boolean("") +
    '\nBoolean("Hello"): ' + Boolean("Hello") +
    "\nBoolean(null): " + Boolean(null) +
    "\nBoolean(undefined): " + Boolean(undefined) +
    "\nBoolean([]): " + Boolean([]) +
    "\nBoolean({}): " + Boolean({})
);


// 05. Parsing

showOutput(
    "parseOutput",
    "parseInt('150.75'): " + parseInt("150.75") +
    "\nparseFloat('150.75'): " + parseFloat("150.75") +
    "\nparseInt('250px'): " + parseInt("250px") +
    "\nparseFloat('45.90kg'): " + parseFloat("45.90kg") +
    "\nparseInt('101', 2): " + parseInt("101", 2)
);


// 06. Truthy and Falsy

showOutput(
    "truthyOutput",
    "Falsy: false, 0, -0, 0n, empty string, null, undefined, NaN" +
    "\nTruthy: true, non-zero numbers, non-empty strings, [], {}, functions"
);


// 07. Type Coercion

showOutput(
    "coercionOutput",
    '"10" + 20 = ' + ("10" + 20) +
    "\nType: " + typeof ("10" + 20) +
    '\n"10" - 20 = ' + ("10" - 20) +
    "\nType: " + typeof ("10" - 20)
);


// 08. Arithmetic Coercion

showOutput(
    "arithmeticOutput",
    '"15" + 5 = ' + ("15" + 5) +
    '\n"15" - 5 = ' + ("15" - 5) +
    '\n"15" * 5 = ' + ("15" * 5) +
    '\n"15" / 5 = ' + ("15" / 5) +
    '\n"15" % 5 = ' + ("15" % 5) +
    '\n"15" ** 5 = ' + ("15" ** 5)
);


// 09. Comparison

showOutput(
    "comparisonOutput",
    '"10" > 5: ' + ("10" > 5) +
    '\n"10" < 20: ' + ("10" < 20) +
    '\n"10" > "2": ' + ("10" > "2") +
    '\n"10" > 2: ' + ("10" > 2)
);


// 10. Equality

showOutput(
    "equalityOutput",
    '10 == "10": ' + (10 == "10") +
    '\n10 === "10": ' + (10 === "10")
);


// 11. Null and Undefined

showOutput(
    "nullOutput",
    "Number(null): " + Number(null) +
    "\nNumber(undefined): " + Number(undefined) +
    "\ntypeof null: " + typeof null +
    "\ntypeof undefined: " + typeof undefined
);


// 12. NaN

showOutput(
    "nanOutput",
    'Number("Hello"): ' + Number("Hello") +
    "\nNumber.isNaN(NaN): " + Number.isNaN(NaN) +
    "\nNumber.isFinite(100): " + Number.isFinite(100) +
    "\nNumber.isInteger(25.5): " + Number.isInteger(25.5)
);


// 13. Arrays

showOutput(
    "arrayOutput",
    "String([]): '" + String([]) + "'" +
    "\nNumber([]): " + Number([]) +
    "\nString([10,20,30]): " + String([10, 20, 30]) +
    "\nNumber([10]): " + Number([10]) +
    "\nNumber([10,20]): " + Number([10, 20])
);


// 14. Objects

showOutput(
    "objectOutput",
    "String({}): " + String({}) +
    "\nNumber({}): " + Number({}) +
    "\nBoolean({}): " + Boolean({})
);


// 15. Advanced

showOutput(
    "advancedOutput",
    '+"50": ' + (+"50") +
    '\n+"Hello": ' + (+"Hello") +
    '\n!!"Hello": ' + (!!"Hello") +
    "\n!!0: " + (!!0) +
    '\n"" || "Guest": ' + ("" || "Guest") +
    '\n"" ?? "Guest": ' + ("" ?? "Guest") +
    "\nNumber(100n): " + Number(100n)
);


// 16. Practical Calculation

showOutput(
    "practicalOutput",
    "Product Price: " + numericPrice +
    "\nQuantity: " + numericQuantity +
    "\nTotal Price: " + totalPrice +
    "\nResult Type: " + typeof totalPrice
);


// 17. Best Practice

showOutput(
    "bestPracticeOutput",
    "Input: " + userInput +
    "\nConverted: " + safeNumber +
    "\nValidation: " +
    (Number.isFinite(safeNumber) ? "Valid Number" : "Invalid Number")
);


// 18. Final Result

showOutput(
    "finalResult",
    "Chapter 04: Type Conversion & Type Coercion" +
    "\nTopics Covered: 20" +
    "\nPractical Examples: 5" +
    "\nProduct Calculation: " + totalPrice
);


// ============================================================
// 23. INTERACTIVE LIVE CONVERSION DEMO
// ============================================================

// HTML input values are Strings.
//
// This demo converts the entered value into:
//
// 1. Number
// 2. Boolean
// 3. parseInt()
// 4. parseFloat()
//
// User input is displayed safely using textContent.

console.log("========== LIVE CONVERSION DEMO ==========");


// Get HTML Elements

const demoInput = document.getElementById("demoInput");
const convertButton = document.getElementById("convertButton");
const clearButton = document.getElementById("clearButton");
const demoOutput = document.getElementById("demoOutput");


// Conversion Function

function runConversionDemo() {

    const originalInput = demoInput.value;

    const numberResult = Number(originalInput);
    const booleanResult = Boolean(originalInput);

    const integerResult = parseInt(originalInput, 10);
    const floatResult = parseFloat(originalInput);

    // Create output using textContent.
    // This safely displays user-entered text.

    demoOutput.textContent =
        "Original Value: " + JSON.stringify(originalInput) +
        "\nOriginal Type: string" +

        "\n\nNumber Conversion: " + numberResult +
        "\nNumber Type: " + typeof numberResult +

        "\n\nBoolean Conversion: " + booleanResult +
        "\nBoolean Type: " + typeof booleanResult +

        "\n\nparseInt(): " + integerResult +
        "\nparseFloat(): " + floatResult;

    console.log("Live Demo Input:", originalInput);
    console.log("Number:", numberResult);
    console.log("Boolean:", booleanResult);
    console.log("parseInt:", integerResult);
    console.log("parseFloat:", floatResult);
}


// Convert Button Event

if (convertButton) {

    convertButton.addEventListener(
        "click",
        runConversionDemo
    );

}


// Clear Button Event

if (clearButton) {

    clearButton.addEventListener(
        "click",
        function() {

            demoInput.value = "";

            demoOutput.textContent =
                "Conversion result will appear here.";

        }
    );

}


// ============================================================
// END OF CHAPTER 04
// ============================================================
//
// Next Chapter:
// Chapter 05 - Conditional Statements
//
// ============================================================
