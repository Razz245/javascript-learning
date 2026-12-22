
// ======================================================
// JAVASCRIPT CHAPTER 06
// LOOPS: COMPLETE A TO Z
// THEORY + LIVE EXAMPLES + INTERACTIVE PRACTICE
// ======================================================


// 01. OUTPUT HELPER

function showOutput(id, content, type = "") {
    const element = document.getElementById(id);

    if (!element) {
        console.warn(`Output element not found: ${id}`);
        return;
    }

    element.textContent = content;
    element.className = "output";

    if (type) {
        element.classList.add(type);
    }
}


// 02. INTRODUCTION

function runIntro() {
    let result = "Without a loop:\n";

    result += "1\n2\n3\n4\n5\n";

    result += "\nWith a loop:\n";

    for (let i = 1; i <= 5; i++) {
        result += i + "\n";
    }

    showOutput("introOutput", result);
}


// 03. FOR LOOP

function runFor() {
    let result = "Count 1 to 10:\n";

    for (let i = 1; i <= 10; i++) {
        result += i + " ";
    }

    result += "\n\nReverse Count:\n";

    for (let i = 10; i >= 1; i--) {
        result += i + " ";
    }

    result += "\n\nIncrement by 2:\n";

    for (let i = 0; i <= 10; i += 2) {
        result += i + " ";
    }

    result += "\n\nMultiple Variables:\n";

    for (let i = 0, j = 10; i <= 5; i++, j--) {
        result += `${i} : ${j}\n`;
    }

    showOutput("forOutput", result);
}


// 04. ARRAY BOUNDARIES

function runBoundaries() {
    const fruits = ["Apple", "Banana", "Mango"];

    let result = "";

    result += `Array Length: ${fruits.length}\n`;
    result += `Last Index: ${fruits.length - 1}\n\n`;

    for (let i = 0; i < fruits.length; i++) {
        result += `Index ${i}: ${fruits[i]}\n`;
    }

    result += "\nUsing <= incorrectly:\n";

    for (let i = 0; i <= fruits.length; i++) {
        result += `Index ${i}: ${fruits[i]}\n`;
    }

    showOutput("boundaryOutput", result);
}


// 05. WHILE LOOP

function runWhile() {
    let result = "";

    let i = 1;

    result += "Counting:\n";

    while (i <= 5) {
        result += i + "\n";
        i++;
    }

    let countdown = 5;

    result += "\nCountdown:\n";

    while (countdown > 0) {
        result += countdown + "\n";
        countdown--;
    }

    result += "Go!\n";

    showOutput("whileOutput", result);
}


// 06. DO WHILE

function runDoWhile() {
    let result = "";

    let i = 1;

    do {
        result += i + "\n";
        i++;
    } while (i <= 5);

    result += "\nFalse condition example:\n";

    let x = 10;

    do {
        result += "Runs once!\n";
    } while (x < 5);

    showOutput("doWhileOutput", result);
}


// 07. FOR OF

function runForOf() {
    let result = "";

    const numbers = [10, 20, 30, 40];

    result += "Array Values:\n";

    for (const number of numbers) {
        result += number + "\n";
    }

    result += "\nSum:\n";

    let sum = 0;

    for (const number of numbers) {
        sum += number;
    }

    result += sum + "\n";

    result += "\nString Characters:\n";

    for (const character of "JavaScript") {
        result += character + "\n";
    }

    result += "\nSet Values:\n";

    const uniqueNumbers = new Set([1, 2, 2, 3, 4]);

    for (const number of uniqueNumbers) {
        result += number + "\n";
    }

    result += "\nMap Entries:\n";

    const user = new Map([
        ["name", "Rahim"],
        ["age", 25]
    ]);

    for (const [key, value] of user) {
        result += `${key}: ${value}\n`;
    }

    showOutput("forOfOutput", result);
}


// 08. FOR IN

function runForIn() {
    const person = {
        name: "Rahim",
        age: 25,
        city: "Chattogram",
        profession: "Developer"
    };

    let result = "Object Properties:\n";

    for (const key in person) {
        result += `Key: ${key} | Value: ${person[key]}\n`;
    }

    result += "\nObject.keys:\n";

    for (const key of Object.keys(person)) {
        result += key + "\n";
    }

    result += "\nObject.values:\n";

    for (const value of Object.values(person)) {
        result += value + "\n";
    }

    result += "\nObject.entries:\n";

    for (const [key, value] of Object.entries(person)) {
        result += `${key} = ${value}\n`;
    }

    showOutput("forInOutput", result);
}


// 09. ARRAY METHODS

function runArrayMethods() {
    const numbers = [1, 2, 3, 4, 5, 6];

    const doubled = numbers.map(number => number * 2);

    const evens = numbers.filter(number => number % 2 === 0);

    const sum = numbers.reduce((total, number) => {
        return total + number;
    }, 0);

    const firstGreaterThanThree = numbers.find(number => number > 3);

    const hasEven = numbers.some(number => number % 2 === 0);

    const allPositive = numbers.every(number => number > 0);

    let result = "";

    result += `Original: ${numbers.join(", ")}\n`;
    result += `Doubled: ${doubled.join(", ")}\n`;
    result += `Even: ${evens.join(", ")}\n`;
    result += `Sum: ${sum}\n`;
    result += `First > 3: ${firstGreaterThanThree}\n`;
    result += `Has Even: ${hasEven}\n`;
    result += `All Positive: ${allPositive}\n`;

    showOutput("arrayMethodsOutput", result);
}


// 10. BREAK

function runBreak() {
    let result = "";

    for (let i = 1; i <= 10; i++) {
        if (i === 5) {
            result += "Break at 5\n";
            break;
        }

        result += i + "\n";
    }

    result += "\nArray Search:\n";

    const numbers = [10, 20, 30, 40];
    const target = 30;

    for (let i = 0; i < numbers.length; i++) {
        result += `Checking ${numbers[i]}\n`;

        if (numbers[i] === target) {
            result += `Found at index ${i}\n`;
            break;
        }
    }

    showOutput("breakOutput", result);
}


// 11. CONTINUE

function runContinue() {
    let result = "Skip Number 5:\n";

    for (let i = 1; i <= 10; i++) {
        if (i === 5) {
            result += "Skipped 5\n";
            continue;
        }

        result += i + "\n";
    }

    result += "\nEven Numbers:\n";

    for (let i = 1; i <= 20; i++) {
        if (i % 2 !== 0) {
            continue;
        }

        result += i + " ";
    }

    showOutput("continueOutput", result);
}


// 12. NESTED LOOPS

function runNested() {
    let result = "";

    result += "Nested Loop:\n";

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            result += `${i}, ${j}\n`;
        }
    }

    result += "\nMultiplication Table:\n";

    for (let i = 1; i <= 5; i++) {
        for (let j = 1; j <= 5; j++) {
            result += `${i} x ${j} = ${i * j}\n`;
        }

        result += "\n";
    }

    result += "Star Pattern:\n";

    for (let i = 1; i <= 5; i++) {
        let row = "";

        for (let j = 1; j <= i; j++) {
            row += "* ";
        }

        result += row + "\n";
    }

    showOutput("nestedOutput", result);
}


// 13. MATRIX

function runMatrix() {
    const matrix = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];

    let result = "";

    for (let row = 0; row < matrix.length; row++) {
        for (let col = 0; col < matrix[row].length; col++) {
            result += matrix[row][col] + " ";
        }

        result += "\n";
    }

    result += "\nUsing for...of:\n";

    for (const row of matrix) {
        for (const value of row) {
            result += value + " ";
        }

        result += "\n";
    }

    showOutput("matrixOutput", result);
}


// 14. STRING EXAMPLES

function runStrings() {
    const word = "JavaScript";

    let characterCount = 0;
    let vowelCount = 0;

    for (const character of word) {
        characterCount++;

        if ("aeiouAEIOU".includes(character)) {
            vowelCount++;
        }
    }

    let reversed = "";

    for (let i = word.length - 1; i >= 0; i--) {
        reversed += word[i];
    }

    let result = "";

    result += `Word: ${word}\n`;
    result += `Characters: ${characterCount}\n`;
    result += `Vowels: ${vowelCount}\n`;
    result += `Reversed: ${reversed}\n`;

    showOutput("stringOutput", result);
}


// 15. OBJECT EXAMPLES

function runObjects() {
    const user = {
        name: "Rahim",
        age: 25,
        city: "Chattogram"
    };

    let result = "Keys:\n";

    for (const key of Object.keys(user)) {
        result += key + "\n";
    }

    result += "\nValues:\n";

    for (const value of Object.values(user)) {
        result += value + "\n";
    }

    result += "\nEntries:\n";

    for (const [key, value] of Object.entries(user)) {
        result += `${key}: ${value}\n`;
    }

    showOutput("objectOutput", result);
}


// 16. FUNCTIONS WITH LOOPS

function sumNumbers(numbers) {
    let sum = 0;

    for (const number of numbers) {
        sum += number;
    }

    return sum;
}


function findMaximum(numbers) {
    if (numbers.length === 0) {
        return undefined;
    }

    let maximum = numbers[0];

    for (const number of numbers) {
        if (number > maximum) {
            maximum = number;
        }
    }

    return maximum;
}


function countEven(numbers) {
    let count = 0;

    for (const number of numbers) {
        if (number % 2 === 0) {
            count++;
        }
    }

    return count;
}


function runFunctions() {
    const numbers = [10, 20, 30, 40, 50];

    let result = "";

    result += `Numbers: ${numbers.join(", ")}\n`;
    result += `Sum: ${sumNumbers(numbers)}\n`;
    result += `Maximum: ${findMaximum(numbers)}\n`;
    result += `Even Count: ${countEven(numbers)}\n`;

    showOutput("functionOutput", result);
}


// 17. LABELLED LOOPS

function runLabels() {
    let result = "";

    result += "Normal break:\n";

    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (j === 2) {
                break;
            }

            result += `${i}, ${j}\n`;
        }
    }

    result += "\nLabelled break:\n";

    outerLoop:
    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (i === 2 && j === 2) {
                break outerLoop;
            }

            result += `${i}, ${j}\n`;
        }
    }

    result += "\nLabelled continue:\n";

    outerLoop:
    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            if (j === 2) {
                continue outerLoop;
            }

            result += `${i}, ${j}\n`;
        }
    }

    showOutput("labelOutput", result);
}


// 18. ADVANCED LOOP EXAMPLES

function runAdvanced() {
    let result = "";

    // Sparse Array
    const sparse = [10, , 30];

    result += "Sparse Array:\n";

    for (const value of sparse) {
        result += String(value) + "\n";
    }

    // Generator
    result += "\nGenerator:\n";

    function* numberGenerator() {
        yield 1;
        yield 2;
        yield 3;
    }

    for (const number of numberGenerator()) {
        result += number + "\n";
    }

    // Custom Iterable
    result += "\nCustom Iterable:\n";

    const range = {
        start: 1,
        end: 5,

        [Symbol.iterator]() {
            let current = this.start;
            const end = this.end;

            return {
                next() {
                    if (current <= end) {
                        return {
                            value: current++,
                            done: false
                        };
                    }

                    return { done: true };
                }
            };
        }
    };

    for (const number of range) {
        result += number + "\n";
    }

    showOutput("advancedOutput", result);
}


// 19. FACTORIAL

function calculateFactorial(number) {
    if (!Number.isInteger(number) || number < 0 || number > 170) {
        return undefined;
    }

    let result = 1;

    for (let i = 1; i <= number; i++) {
        result *= i;
    }

    return result;
}


// 20. PRIME CHECK

function isPrime(number) {
    if (!Number.isInteger(number) || number <= 1) {
        return false;
    }

    for (let i = 2; i * i <= number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}


// 21. REVERSE NUMBER

function reverseNumber(number) {
    let reversed = 0;

    while (number > 0) {
        const digit = number % 10;

        reversed = reversed * 10 + digit;

        number = Math.floor(number / 10);
    }

    return reversed;
}


// 22. FIBONACCI

function fibonacci(count) {
    const result = [];

    let a = 0;
    let b = 1;

    for (let i = 0; i < count; i++) {
        result.push(a);

        const next = a + b;

        a = b;
        b = next;
    }

    return result;
}


// 23. REMOVE DUPLICATES

function removeDuplicates(numbers) {
    const unique = [];

    for (const number of numbers) {
        if (!unique.includes(number)) {
            unique.push(number);
        }
    }

    return unique;
}


// 24. FREQUENCY COUNTER

function countFrequency(items) {
    const frequency = {};

    for (const item of items) {
        frequency[item] = (frequency[item] || 0) + 1;
    }

    return frequency;
}


// 25. PRACTICAL ALGORITHMS

function runAlgorithms() {
    let result = "";

    result += "Factorial 5: " + calculateFactorial(5) + "\n";
    result += "Prime 17: " + isPrime(17) + "\n";
    result += "Prime 20: " + isPrime(20) + "\n";
    result += "Reverse 12345: " + reverseNumber(12345) + "\n";

    result += "\nFibonacci:\n";
    result += fibonacci(10).join(", ") + "\n";

    const numbers = [1, 2, 2, 3, 4, 4, 5];

    result += "\nOriginal:\n";
    result += numbers.join(", ") + "\n";

    result += "\nUnique:\n";
    result += removeDuplicates(numbers).join(", ") + "\n";

    const fruits = ["apple", "banana", "apple", "mango", "banana"];

    result += "\nFrequency:\n";
    result += JSON.stringify(countFrequency(fruits), null, 2);

    showOutput("algorithmOutput", result);
}


// 26. MULTIPLICATION TABLE LAB

const tableButton = document.getElementById("tableButton");

if (tableButton) {
    tableButton.addEventListener("click", function() {
        const input = document.getElementById("tableNumber");
        const number = Number(input.value);

        if (
            input.value.trim() === "" ||
            !Number.isInteger(number) ||
            number < 1 ||
            number > 100
        ) {
            showOutput(
                "tableOutput",
                "Enter a valid whole number from 1 to 100.",
                "error"
            );

            return;
        }

        let result = `Multiplication Table: ${number}\n\n`;

        for (let i = 1; i <= 10; i++) {
            result += `${number} x ${i} = ${number * i}\n`;
        }

        showOutput("tableOutput", result, "result");
    });
}


// 27. CLEAR TABLE OUTPUT

const clearButton = document.getElementById("clearButton");

if (clearButton) {
    clearButton.addEventListener("click", function() {
        showOutput("tableOutput", "Output cleared.");
    });
}


// 28. EVEN NUMBER GENERATOR

const evenButton = document.getElementById("evenButton");

if (evenButton) {
    evenButton.addEventListener("click", function() {
        const input = document.getElementById("evenLimit");
        const limit = Number(input.value);

        if (
            input.value.trim() === "" ||
            !Number.isInteger(limit) ||
            limit < 1 ||
            limit > 1000
        ) {
            showOutput(
                "evenOutput",
                "Enter a whole number between 1 and 1000.",
                "error"
            );

            return;
        }

        let result = "";

        for (let i = 2; i <= limit; i += 2) {
            result += i + " ";
        }

        showOutput("evenOutput", result, "result");
    });
}


// 29. FACTORIAL LAB

const factorialButton = document.getElementById("factorialButton");

if (factorialButton) {
    factorialButton.addEventListener("click", function() {
        const input = document.getElementById("factorialInput");
        const number = Number(input.value);

        if (
            input.value.trim() === "" ||
            !Number.isInteger(number) ||
            number < 0 ||
            number > 170
        ) {
            showOutput(
                "factorialOutput",
                "Enter a whole number between 0 and 170.",
                "error"
            );

            return;
        }

        const result = calculateFactorial(number);

        showOutput(
            "factorialOutput",
            `${number}! = ${result}`,
            "result"
        );
    });
}


// 30. ARRAY ANALYZER LAB

const arrayButton = document.getElementById("arrayButton");

if (arrayButton) {
    arrayButton.addEventListener("click", function() {
        const input = document.getElementById("arrayInput");

        const rawValues = input.value.split(",");

        if (input.value.trim() === "") {
            showOutput(
                "arrayOutput",
                "Enter comma-separated numbers.",
                "error"
            );

            return;
        }

        const numbers = rawValues.map(value => value.trim());

        if (numbers.some(value => value === "" || !Number.isFinite(Number(value)))) {
            showOutput(
                "arrayOutput",
                "Invalid input. Use numbers separated by commas.",
                "error"
            );

            return;
        }

        const values = numbers.map(Number);

        let sum = 0;
        let minimum = values[0];
        let maximum = values[0];

        for (const number of values) {
            sum += number;

            if (number < minimum) {
                minimum = number;
            }

            if (number > maximum) {
                maximum = number;
            }
        }

        const average = sum / values.length;

        let result = "";

        result += `Array: ${values.join(", ")}\n`;
        result += `Length: ${values.length}\n`;
        result += `Sum: ${sum}\n`;
        result += `Average: ${average}\n`;
        result += `Minimum: ${minimum}\n`;
        result += `Maximum: ${maximum}\n`;

        showOutput("arrayOutput", result, "result");
    });
}


// 31. STAR PATTERN LAB

const starButton = document.getElementById("starButton");

if (starButton) {
    starButton.addEventListener("click", function() {
        const input = document.getElementById("starRows");
        const rows = Number(input.value);

        if (
            input.value.trim() === "" ||
            !Number.isInteger(rows) ||
            rows < 1 ||
            rows > 20
        ) {
            showOutput(
                "starOutput",
                "Enter a whole number from 1 to 20.",
                "error"
            );

            return;
        }

        let result = "";

        for (let i = 1; i <= rows; i++) {
            let line = "";

            for (let j = 1; j <= i; j++) {
                line += "* ";
            }

            result += line + "\n";
        }

        showOutput("starOutput", result, "result");
    });
}


// 32. QUIZ SYSTEM

const quizForm = document.getElementById("quizForm");

if (quizForm) {
    quizForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const answers = {
            q1: "b",
            q2: "c",
            q3: "a",
            q4: "b",
            q5: "b",
            q6: "b",
            q7: "c",
            q8: "a",
            q9: "b",
            q10: "c"
        };

        let score = 0;
        let unanswered = 0;

        for (const question in answers) {
            const selected = quizForm.querySelector(
                `input[name="${question}"]:checked`
            );

            if (!selected) {
                unanswered++;
                continue;
            }

            if (selected.value === answers[question]) {
                score++;
            }
        }

        let result = `Your Score: ${score}/10\n`;
        result += `Percentage: ${score * 10}%\n`;
        result += `Unanswered: ${unanswered}\n\n`;

        if (score === 10) {
            result += "Excellent! Perfect Score!";
        } else if (score >= 7) {
            result += "Great job! Keep practicing.";
        } else if (score >= 5) {
            result += "Good start. Review the chapter again.";
        } else {
            result += "Review the concepts and try again.";
        }

        showOutput("quizOutput", result, "result");
    });

    quizForm.addEventListener("reset", function() {
        showOutput("quizOutput", "Quiz reset. Try again!");
    });
}


// 33. CONSOLE PRACTICE

console.log("====================================");
console.log("JavaScript Chapter 06 - Loops");
console.log("Complete A to Z Study Project");
console.log("====================================");

for (let i = 1; i <= 5; i++) {
    console.log("Practice Iteration:", i);
}

console.log("Factorial 5:", calculateFactorial(5));
console.log("Prime 17:", isPrime(17));
console.log("Fibonacci:", fibonacci(10));

console.log("Chapter 06 script loaded successfully.");
