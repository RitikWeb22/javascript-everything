// 🔹 1. Create a function that prints “Hello JavaScript!”

function abcd() {
    console.log("Hello JavaScript!");

}
// abcd();
// abcd();
// abcd();


// 🔹 2. Write a function that takes your name as a parameter and prints:

function abc(names) {
    console.log(`Hello ${names}, welcome to JS world!`);
}
// abc("Ritik");

// 🔹 3. Create a function that adds two numbers and returns their sum.
// Input → 5, 10

function add(sum1, sum2) {
    console.log(sum1 + sum2);
}
// add(5, 10);

// 🔹 4. Write a function that checks if a number is even or odd.;

function ab(num) {
    if (num % 2 === 0) console.log("This is a even number");
    if (num % 2 === 1) console.log("This is a odd number");
}
// ab(3);
// ab(10);


// 5. Create a function that returns the square of a number.

//     Example:
// Input → 4 → Output → 16;

function sqr(square) {
    console.log(square ** 2);
}

// sqr(2);
// sqr(3);
// sqr(4)


// 🔹 6. Create a function with a default parameter.;
function greet(name = "Guest") {
    console.log(`Hello ${name}`);
}

// greet();

// 🔹 7. Create a function that finds the sum of any number of arguments using rest parameter.;

function sum(...val) {
    let total = 0;

    for (let i = 0; i < val.length; i++) {
        total = total + val[i];

    }
    console.log("the total is " + total);
}
// sum(2, 4, 6, 8);


//Closures and lexical scoping
// const add5 = makeAdder(5);
// console.log(add5(10)); // 15


function makeAdder(num) {
    return function (x) {
        return num + x;
    };
}
function add() {
    const add5 = makeAdder(5);

    function inner() {
        console.log(add5(10));
    }
    inner();
}

// add();

// 🔹 Q1.Counter Function(Easy)

// 👉 Create a function createCounter() that returns another function.
// Every time you call that inner function, it should increase and print the count.;

function createCounter() {
    let count = 0;

    return function () {
        count++; // increase by 1 each time
        console.log("Count is:", count);
    };
}

const counter = createCounter();

// counter();
// counter();
// counter();

// 🔹 Q2.Multiply by(Medium)

// 👉 Create a function multiplyBy(num) that returns another function which multiplies any given number by num.


function multiplyBy(num) {
    return function (x) {
        return num * x;
    };
}
function main() {
    const double = multiplyBy(2);
    const triple = multiplyBy(3);

    function inner() {
        console.log(double(5)); // 10  
        console.log(triple(5)); // 15
    };
    inner();

}
// main();




// bank system
function bankAccount() {
    let balance = 0;

    function deposite(amount) {
        balance += amount;
        console.log(`Amount deposited is ${amount}. Current balance is ${balance}`);
    }
    function withdraw(amount) {
        if (amount > balance) {
            console.log("insuficent fund!");
        }
        else {
            balance -= amount;
            console.log(`Amount withdraw is ${amount}. Current balance is ${balance}`);
        }

    }
    return { deposite, withdraw };
}
const bankbalance = bankAccount();

bankbalance.deposite(500);
bankbalance.withdraw(200);
bankbalance.withdraw(400);