// // 1. Print 1 to 10

// // Use a for loop to print numbers 1 to 10.;

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }


// // 2. Print 10 to 1

// // Use a while loop to print numbers in reverse.;

// let i = 10;

// while (i >= 1) {
//     console.log(i);
//     i--;
// }

// // 🔹 3. Print only even numbers from 1 to 20;

// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) console.log(`${i} this is even`);
// }

// // 🔹 4. Print only odd numbers from 1 to 15;

// for (let i = 1; i <= 15; i++) {
//     if (i % 2 === 1) console.log(`${i} this is odd`);
// }


// // 5. Print the multiplication table of 2
// for (let i = 1; i <= 10; i++) {
//     console.log(`2 x ${i} = ${2 * i}`);
// }


// // 🔹 6. Print the sum of numbers from 1 to 10

// sum = 0;

// for (let i = 1; i <= 10; i++) {
//     sum = sum + i;
// }
// console.log(sum);


// // 🔹 8. Print “even” or “odd” for numbers 1 to 10;
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) console.log(`${i} is even`);
//     if (i % 2 === 1) console.log(`${i} is odd`);
// }

// // 🔹 9. Ask user for a number and print its table;

// let val = prompt("enter any number i started a table ");

// for (let i = 1; i <= 10; i++) {
//     console.log(`${val} x ${i} = ${val * i}`);
// }


// // 🔹 10. Stop the loop when you reach 7;

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
//     if (i === 7) break;
// }

// // 🔹 11. Skip numbers divisible by 3;

// for (let i = 1; i <= 50; i++) {
//     if (i % 3 === 0) continue;
//     console.log(i);
// }


// // 🔹 12. Print first 5 odd numbers only;
// let count = 0;
// for (let i = 1; i <= 50; i++) {
//     if (i % 2 === 1) {
//         count++;
//         console.log(i);
//     }

//     if (count === 5) {
//         break;
//     }
// }

// // 🔹 13. Print squares of numbers from 1 to 10;

// for (let i = 1; i <= 10; i++) {

//     console.log(i ** 2);

// }

// // 🔹 14. Print cubes of numbers from 1 to 10

// for (let i = 1; i <= 10; i++) {

//     console.log(i ** 3);

// }


// // 🔹 15. Print all numbers from 1 to 100, but only those divisible by both 2 and 5;

// for (let i = 1; i <= 100; i++) {
//     if (i % 2 === 0 && i % 5 === 0) {
//         console.log(i);
//     }

// }

// // 🟡 LOOP PRACTICE LEVEL 2 (10 Questions)

// // 🔹 1. Print numbers from 1 to n in reverse;
// // 👉 Take a number from user and print from n down to 1.

// let i = prompt("enter any number");

// while (i > 0) {
//     console.log(i);
//     i--;
// }

// Q2 Print the sum of even numbers from 1 to 50;

// let sum = 0;

// for (let i = 1; i <= 50; i++) {
//     if (i % 2 === 0) {
//         sum = sum + i;
//     }
// }
// console.log(sum);

// 🔹 3. Print the sum of odd numbers from 1 to 50;
// let sum = 0;
// for (let i = 1; i <= 50; i++) {
//     if (i % 2 === 1) {
//         sum = sum + i;
//     }
// }
// console.log(sum);


// 🔹 4. Find the factorial of a number;

// Example:
// If user enters 5 → output should be 120;

// let num = prompt("enter number i guess the fraction");

// let sum = 1;
// for (let i = 1; i <= num; i++) {
//     sum = sum * i;

// }
// console.log(sum);

// 🔹 5. Count how many numbers between 1 to 100 are divisible by 7;
// let count = 0;
// for (let i = 1; i <= 100; i++) {
//     if (i % 7 === 0) {
//         count++;
//     }
// }
// console.log(count);

// 🔹 6. Print all numbers between 1 and 100 that are divisible by both 3 and 5

// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log(i);
//     }
// }

// 🔹 7. Print the table of 1 to 5 using nested loops

// for (let i = 1; i <= 5; i++) {
//     let row = "";
//     for (let j = 1; j <= 10; j++) {
//         row += (`${i} x ${j} = ${i * j}`) + "\n";
//     }
//     console.log(row);
// }

// 🔹 8. Print this pattern using a loop

for (let i = 1; i <= 10; i++) {
    let row = "";
    row += console.log("*".repeat(i));
}



// 🔹 9. Reverse a number

// 👉 Example: if user enters 1234, print 4321.
//     (Hint: use % and Math.floor() inside a while loop)

let asknumb = prompt("enter and number ");
asknumb = Number(asknumb);
let rev = 0;
while (asknumb > 0) {
    let lastdigit = asknumb % 10;
    rev = rev * 10 + lastdigit;
    asknumb = Math.floor(asknumb / 10);
}
console.log("Reversed number is:", rev);




// 10. Print all numbers between 1–100, but:

// Print "Fizz" if divisible by 3

// Print "Buzz" if divisible by 5

// Print "FizzBuzz" if divisible by both
// Otherwise print the number itself.;

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}