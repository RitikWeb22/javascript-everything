//Q1 print number  form 1 to 10; using a for  loop

// for (let i = 1; i < 11; i++) {
//     console.log(i);
// }

// Q2 Print number form 10 to 1 using while loop

// let i = 10;

// while (i > 0) {
//     console.log(i);
//     i--;
// }

// Q3 print even numbers from 1 to 20 for usig for loop.

// for (let i = 1; i < 21; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }

// Q4 Print odd number form 1 to 15 using a while loop

// let i = 1;
// while (i < 16) {
//     if (i % 2 === 1) {
//         console.log(i);
//     }
//     i++;
// }
// Q5 Print the multiplication table of 5 (i.e.,5*1=5)

// for (let i = 1; i <= 10; i++) {
//     console.log(`5 x ${i}  = ${5 * i}`);
// }

//Q6 print the sum of the numberd 1 to 100 using loop.
// let sum = 0;
// for (let i = 1; i < 101; i++) {
//     sum = sum + i;
// }

// console.log(sum);

// Q7 Print all numbers between 1 to 50 that are divisible by 3

// for (let i = 1; i < 51; i++) {
//     if (i % 3 === 0) {
//         console.log(i);
//     }
// }




// Q8 ask the user for a number and print whether each number form 1 to that number is even or odd.
// let val = prompt("give me any number");

// for (let i = 1; i <= val; i++) {
//     if (i % 2 === 0) {
//         console.log(`${i} is even`);
//     }
//     if (i % 2 === 1) {
//         console.log(`${i} is odd`);
//     }
// }

// Q9 count how many numbers between 1 to 100 are they divisiable by both 3 and 5.

// for (let i = 1; i < 101; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log(i);
//     }
// }

// Q10 Stop at first multiple of 7

// write a  loop form 1 to 100 that:
// . Prints each numbers
// . Stops completely when it finds the first number divisible by 7

// for (let i = 1; i < 101; i++) {
//     console.log(i);
//     if (i % 7 === 0) {
//         break;
//     }
// }


// Q11  Skip Multiples of 3

// write a loop form 1 to 20 that : Skips numbers divisible by 3
// prints all other number


// for (let i = 1; i < 21; i++) {
//     if (i % 3 === 0) {
//         continue;
//     }
//     console.log(i);
// }


// wirte 5 odd number and stop using 1 to 100 number ;


// let count = 0;
// for (let i = 0; i < 101; i++) {
//     if (i % 2 === 1) {
//         count++;
//         console.log(i);
//     }
//     if (count === 5) break;
// }