// Q1 💰 Currency Converter:
// Ask user for amount in rupees and convert it into dollars. (1 USD = 83 INR);

let askUser = prompt("Enter your amount in rupees");
let num = Number(askUser);
let usd = 0.011;

console.log(`Your ${num} rupees is coverted into usd Currency is ${num * usd} dollar`);

// Q2 Simple Calculator:
// Ask two numbers and an operator(+, -, *, /);

let input_num1 = prompt("Enter the First Number");
let input_num2 = prompt("Enter the Secound Number");
let operators = prompt("what you want to do ");
num1 = Number(input_num1);
num2 = Number(input_num2);

if (operators === "+") console.log("the sum of your given number is " + num1 + num2);
if (operators === "-") console.log("the subtract of your given number is " + num1 - num2);
if (operators === "*") console.log("the multiply of your given number is " + num1 * num2);
if (operators === "/") console.log("the division of your given number is " + num1 / num2);
if (operators === "%") console.log("the reminder  of your given number is " + num1 % num2);

// Q3 BMI Calculator:

let input_height = prompt("Enter your height in meter");
let input_weight = prompt("Enter your Weight in kg");
let Height = Number(input_height);
let Weight = Number(input_weight);
let IBM = Weight / (Height * Height);
let result = Math.floor(IBM);

switch (true) {
    case (result < 18):
        console.log("Underweight");
        break;
    case (result < 25):
        console.log("Normal weight");
        break;
    case (result < 30):
        console.log("Overweight");
        break;
    default:
        console.log("Obese");
        break;
}

// Q4 Age Calculator
// Ask birth year, calculate age, and print message like

let year = prompt("give me your date of birth year");

// let num = Number(year);

let present = new Date();
let storePresentDate = present.getFullYear();

let calculate = console.log(`Your age is ${storePresentDate - num}.`);



// Q5  💡 Discount Finder:

// Ask for product price.

// If price > 1000 → apply 20 % discount

// Else → 10 % discount

// Show final amount.


let productPrice = prompt();

if (productPrice >= 1000) {
    let discount = productPrice * 0.2;
    let total = productPrice - discount;
    console.log(`you can get 20% off ${total}`);
}
else {
    let discount = productPrice * 0.1;
    let total = productPrice - discount;
    console.log(`you can get 10% off ${total}`);
}


// Q6 🧾 Grade Calculator:

// Take student marks(0–100).

// Print grade based on marks:

// 90 + → A;

// 80–89 → B;

// 70–79 → C

// below 70 → Fail;

let stdMarks_input = prompt();
let stdmarks = Number(stdMarks_input);

switch (true) {
    case (stdmarks >= 90):
        console.log("A+");
        break;
    case (stdmarks >= 80):
        console.log("b");
        break;
    case (stdmarks >= 70):
        console.log("c");
        break;
    default:
        console.log("fail");
        break;
}

// Q7 Sum of digits:

// Input a number(like 1234).

//     Output → 1 + 2 + 3 + 4 = 10;

let num_input = prompt("enter any number");
// let num = Number(num_input);
let sum = 0;
for (let i = 1; i <= num; i++) {
    sum = sum + i;

}

console.log(sum);


// 🎲 Random Guessing Game:

// Generate random number(1–10).

// Ask user to guess.

// If matches → “You Win!”, else → “Try Again!”

let userInput = prompt("enter your guess");
let genNum = Math.floor(Math.random() * 10);
let input = Number(userInput);
console.log(genNum);

if (input === genNum) console.log("You Win!");
else {
    console.log("Try again");
}



// Table Generator:

// Take user input(like 7).

// Print its multiplication table using loop.;

let table = prompt("enter any number to make table");

// let num = Number(table);

for (let i = 1; i <= 10; i++) {
    console.log(`${num} X ${i} = ${num * i}`);

}


// Factorial Finder:

// Input a number

// Output factorial(like 5! = 120);

// let number = prompt("make it  factorial number");
// let num = Number(number);
// let sum = 1;

for (let i = 1; i <= num; i++) {
    sum = sum * i;
}
console.log(sum);

// 🛒 E-Commerce Total Bill:

// Write a function getTotal(items) where items is an array of prices.

// Return total bill amount.;

function getTotal(items) {

    let sum = 0;
    for (let i = 0; i < items.length; i++) {
        sum += items[i];

    }
    console.log(`Your product total is ${sum}`);
}
getTotal([20, 330, 400]);



// 🚗 Speed Checker:

// Function checkSpeed(speed)

// If speed <= 60 → "Safe"

// If speed > 60 && speed <= 100 → "Warning"

// Else → "License Suspended";

function checkSpeed(speed) {
    if (speed <= 60) {
        console.log("Safe");
    } else if (speed > 60 && speed < 100) {
        console.log("Warning! Slow down!");
    } else {
        console.log("Over Speed! Fine ahead ");
    }
}

checkSpeed(68);
checkSpeed(40);
checkSpeed(120);


// 🕒 Countdown Timer(Logic):

// Function countdown(n) prints from n → 0;

// Print “Time’s up!” when done.;



function countdown(n) {
    for (let i = n; i >= 0; i--) {
        if (i === 0) {
            console.log("Time is up");
        }
        else {
            console.log(i);
        }
    }
}
countdown(10);


// Bank Balance Simulator:

// Function bank(balance, action, amount)

// If action = “deposit” → add amount

// If action = “withdraw” → subtract

// Else print “Invalid Action”


function bank() {
    let balance = 0;

    function deposite(amount) {
        balance += amount;
        console.log(` Your deposite rupees ${amount} and your current balance is ${balance}`);
    }
    function withdraw(amount) {
        if (amount > balance) {
            console.log("Invalid Action");
        }
        else {
            balance -= amount;
            console.log(` Your withdraw rupees ${amount} and your current balance is ${balance}`);
        }
    }

    return { deposite, withdraw };
}
let bankBalance = bank();

bankBalance.deposite(400);
bankBalance.withdraw(200);
bankBalance.withdraw(500);
bankBalance.deposite(400);

