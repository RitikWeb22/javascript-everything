// Q1. What will be the output ?

let age = 20;

if (age < 18) {
    console.log("Minor");
} else {
    console.log("Adult");
}
//  answer is = Adult


// Q2. Predict output:

let num = 10;

if (num > 15) {
    console.log("Greater");
} else if (num === 10) {
    console.log("Equal");
} else {
    console.log("Smaller");
}

// answer = Equal

// Q3 What will this print?

let color = "green";

switch (color) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid color");
}

// answer = Go

// Q4 Write a program using if...else if...else:
// 👉 If temperature > 30 → print "Hot"
// 👉 If 20–30 → print "Warm"
// 👉 If < 20 → print "Cold";

if (val > 30) {
    console.log("Hot");
} else if (val >= 20 && val <= 30) {
    console.log("Warm");
} else {
    console.log("Cold");
}


// Q5 What will be printed?
function checkNumber(num) {
    if (num <= 0) {
        return console.log("Negative or Zero");
    }
    console.log("Positive number");
}

checkNumber(33);
// checkNumber(-5);

// Q6 What will this code print?

let marks = 85;

if (marks > 90) console.log("Excellent");
else if (marks > 70) console.log("Good");
else console.log("Try Again");

// answer is Good

// Q7 Write a program using switch-case:
// 👉 Input a fruit name(apple, banana, mango)
// and print:

// apple → "Red Fruit 🍎";

// banana → "Yellow Fruit 🍌";

// mango → "King of fruits 🥭";

// otherwise → "Unknown fruit ❓";


let fruitName = prompt('enter your fav fruit name');

switch (fruitName) {
    case "apple":
        console.log("Red Fruit");
        break;

    case "banana":
        console.log("Yellow Fruit");
        break;
    case "mango":
        console.log("King of  Fruit");
        break;
    default:
        console.log("Unknown fruit ❓");
        break;
}

// Q8 Explain what “Early Return Pattern” means in your own words and write a small example function using it.;
// its make code if else statement more neat and clean

function checkNumber(marks) {
    if (marks >= 90 && marks <= 100) return console.log("Excellent");
    if (marks >= 80 && marks <= 89) return console.log("Very Good");
    if (marks >= 70 && marks <= 79) return console.log("Good");
    if (marks >= 60 && marks <= 69) return console.log("Average");
    if (marks >= 50 && marks <= 59) return console.log("Pass");
    else return console.log("Fail");
}

checkNumber(87);
