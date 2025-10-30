// 🟢 Level 1 — Basics

// Ek array fruits = ["apple", "banana", "mango"] banao aur second element print karo.;
let first = ["apple", "banana", "mango"];
console.log(first[1]);

// Array numbers = [10, 20, 30, 40, 50] ka last element print karo.
let second = [10, 20, 30, 40, 50];
console.log(second[4]);

// numbers me ek aur value 60 add karo(end me).;
let third = [10, 20, 30, 40, 50];
third.push(60);
console.log(third);

// numbers ke starting me 5 add karo.
let four = [10, 20, 30, 40, 50, 60];
four.unshift(5);
console.log(four);

// numbers me se last element hatao.
let five = [10, 20, 30, 40, 50, 60];
five.pop();
console.log(five);
// numbers me se first element hatao.
let six = [10, 20, 30, 40, 50, 60];
six.shift();
console.log(six);

// numbers[2] ki value ko 100 se replace karo.
let seven = [10, 20, 30, 40, 50, 60];
seven[2] = 100;
console.log(seven);

// Agar koi index exist nahi karta to kya output milega ? (e.g.numbers[10]);
//undefined answer

// Ek array banao [1, 2, 3, 4, 5] aur uska copy slice() se banao.

let eight = [1, 2, 3, 4, 5];
let eighty = eight.slice();
eighty.push(6);
console.log(eighty);
console.log(eight);

// Ek array[1, 2, 3, 4, 5] ko reverse karo.;
let nine = [1, 2, 3, 4, 5];
nine.reverse();
console.log(nine);

// [4,2,8,1,5] ko ascending order me sort karo.

let ten = [4, 2, 8, 1, 5];
ten.sort((a, b) => a - b);
console.log(ten);

// [4, 2, 8, 1, 5] ko descending order me sort karo.;

let eleven = [4, 2, 8, 1, 5];
eleven.sort((a, b) => b - a);
console.log(eleven);

// Array [1,2,3,4,5] me se beech ke 2 values hatane ke liye splice() use karo.

let twly = [1, 2, 3, 4, 5];
twly.splice(2, 2);
console.log(twly);

// Ek array [1,2,3,4,5] me har number ko 2 se multiply karne ke liye map() use karo.

let thirteen = [1, 2, 3, 4, 5];

let vr = thirteen.map(val => val * 2);

console.log(vr);

// [10,20,30,40,50] me se sirf 30 se upar ke numbers ke liye filter() lagao.

let forthy = [10, 20, 30, 40, 50];
let fil = forthy.filter((val) => {
    return val > 30;
});
console.log(fil);

// [1,2,3,4,5] ka sum nikalne ke liye reduce() lagao.

let dd = [1, 2, 3, 4, 5];
let ff = dd.reduce((acc, val) => {
    return acc + val;
}, 0);
console.log(ff);

// Ek array students = [{name:"Ritik",id:1},{name:"Suman",id:2}] banao aur find se id === 2 wala student nikalo.

let students = [
    { name: "Ritik", id: 1 },
    { name: "Suman", id: 2 },
    { name: "Noor", id: 3 },
];
let std = students.find((val) => {
    return val.id === 2;
});
console.log(std);

// [10,20,30,40] me check karo kya koi value 25 se badi hai (some() use karke).

let ss = [10, 20, 30, 40];

let tt = ss.some((val) => {
    return val > 25;
});
console.log(tt);

// [10,20,30,40] me check karo kya sabhi values 5 se badi hain (every() use karke).

let see = [10, 20, 30, 40];
let res = see.every((val) => {
    return val > 5;
});

console.log(res);

// Ek array[1, 2, 3, 4, 5] destructure karke pehle do elements alag variable me store karo.;

let arr = [1, 2, 3, 4, 5];

let [a, b] = arr;
console.log(a, b, arr);

// Ek array[1, 2, 3] ka copy banao using spread operator (...).

let abc = [1, 2, 3];
let def = [...abc];
def.push(4);
console.log(def);

// Do arrays[1, 2, 3] aur[4, 5, 6] ko merge karo using spread operator.;
let bsr = [1, 2, 3];
let bse = [4, 5, 6];
let merges = [...bsr, ...bse];
console.log(merges);

// Ek array [10,20,30,40,50] likho aur usme se middle element hata do using splice().

let sed = [10, 20, 30, 40, 50];
sed.splice(2, 1);
console.log(sed);

// Ek array names = ["ritik","suman","aryan","jassica"] likho aur sabhi names ko uppercase me convert karo using map().

let myarres = ["ritik", "suman", "aryan", "jassica"];

let rese = myarres.map((val) => {
    return val.toUpperCase();

});
console.log(rese);

// Ek array[5, 10, 15, 20, 25] likho aur usme se sirf even numbers nikaalo using filter().;

let ses = [5, 10, 15, 20, 25];
let sees = ses.filter((val) => {
    return val % 2 === 0;

});
console.log(sees);

// Ek array [2,4,6,8] likho aur check karo kya har number even hai using every().

let hh = [2, 4, 6, 8];
let rr = hh.every((val) => {
    return val % 2 === 0;
});
console.log(rr);

// Ek array[1, 3, 5, 7, 10] likho aur check karo kya koi number even hai using some().;

let ww = [1, 3, 5, 7, 10];
let qq = ww.some((val) => {
    return val % 2 === 0;
});
console.log(qq);

// Ek array[1, 2, 3, 4, 5] likho aur reduce ka use karke multiply of all numbers nikaalo.;
let ll = [1, 2, 3, 4, 5];
let oo = ll.reduce((acc, val) => {
    return acc + val;
}, 0);
console.log(oo);
// Ek array [1,2,3,4,5] likho aur uska reverse sorted version banao.

let sdsd = [1, 2, 3, 4, 5];
sdsd.reverse().sort();

console.log(sdsd);

// Ek nested array [1,[2,3],[4,5]] likho aur sirf inner arrays ke elements ko combine karke ek flat array banao.

let kjfkl = [1, [2, 3], [4, 5]];
let jkljl = kjfkl.flat();
console.log(jkljl);