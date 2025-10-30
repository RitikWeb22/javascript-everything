
// 🔥 PRACTICE SET(LEVEL - WISE)
// 🟢 Basic Level
// Ek object car banao jisme brand, model, year ho.

// Console me sab print karo.

let car = {
    bandname: "BMW",
    model: "S7",
    year: 2019
};
console.log(car);

// Ek object student banao aur uske name aur marks print karo.
// Fir ek aur property grade add karo.

let student = {
    stdName: "Ritik",
    marks: 68
};
student.grade = "b";
console.log(student);
// Object ke saare keys aur values alag - alag print karo using Object.keys() aur Object.values().

let cars = {
    bandname: "BMW",
    model: "S7",
    year: 2019
};
console.log(Object.keys(cars));
console.log(Object.values(cars));


// 🟡 Intermediate Level

// Nested object user likho jisme address ke andar city aur pin ho.
// Fir destructuring se city nikaalo.



let user = {
    username: "Ritik",
    userEmail: "test@gmail.com",
    userNumber: 739478983,
    location: {
        city: "New Delhi",
        pin: 787343
    }
};

let { city } = user.location;

//     for...in loop se ek object ke saare key - value print karo.
let mainUser = {
    username: "Ritik",
    userEmail: "test@gmail.com",
    userNumber: 739478983,
};
for (let key in mainUser) {
    console.log(key, mainUser[key]);
}
// Ek object person1 copy karo into person2 using spread operator aur verify karo dono alag hain.;

let person1 = {
    name: "Ritik",
    age: 22,
    profession: "Web developer"
};

let person2 = { ...person1 };
person2.profession = "software engineer";

console.log(person2);
console.log(person1);


// 🔴 Advanced Level

// Ek nested object ka deep clone banao using JSON.parse(JSON.stringify()).

let person = {
    username: "Ritik",
    userEmail: "test@gmail.com",
    userNumber: 739478983,
    location: {
        city: "New Delhi",
        pin: 787343
    }
};
console.log(person);
let person3 = JSON.parse(JSON.stringify(person));
person3.location.city = "Mumbai";

console.log(person3);

// Optional chaining ka use karke safe access dikhao.
let obj = {
    name: "Ritik",
    address: { city: "Delhi" }
};

console.log(obj?.address?.city);
console.log(obj?.office?.city);


// Dynamic key se ek object banao([variable] syntax use karke).
let role = "admin";
let users = {
    [role]: "Ritik"
};
console.log(users);

// Ek array of objects banao(e.g.students list) aur loop se sabka name print karo.;
let std = [{
    name: "Ritik",
    age: 23,
    class: "XII-A"
},
{
    name: "Suman",
    age: 22,
    class: "XII-A"
},
{
    name: "Arjun",
    age: 13,
    class: "XII-A"
},
];

for (let i = 0; i < std.length; i++) {
    console.log(std[i].name);

}
// for use hogaya agar array hai to or agar object hai sirf tho for-in


// Create an object for a student with name,age,and isEnrolled.

let students = {
    name: "Ritik",
    age: 25,
    isEnrolled: true
};
console.log(students);

// Can an object key be a number or boolean? Try this

const objss = {
    true: "yes",
    42: "answer"
};
console.log(objss[42]); //yes;

// Access the value of "first-name" form this Object:

const obj1 = {
    "first-name": "Ritik",

};
console.log(obj1["first-name"]);

// Given a dynamic key let key = "age", how wil you access user [key]

let key = "age";

let userers = {
    age: 25
};

console.log(userers[key]);

// from the object below ,print the latitude

const locationss = {
    city: "New Delhi",
    coordinates: {
        lat: 23.2,
        lan: 77.4
    }
};
let { lat } = locationss.coordinates;
console.log(lat);

// what will happen if coordinates is missing? How can you prevent errors?

const locationse = {
    citys: "New Delhi",
    coordinate: {
        lats: 23.2,
        lan: 77.4
    }
};
console.log(locationse?.coordinate?.lats);
// Destructure the city and lat form the location obj above

let { citys } = locationse;
let { lats } = locationse.coordinate;
console.log(citys);
console.log(lats);

// Destructure the key "first-name" as a veriable called firstname

const obj2 = {
    "first-name": "Ritik",

};

let { "first-name": firstName } = obj2;

console.log(firstName);


// use for-in loop to log all keys in the objects

let course = {
    title: "javascript",
    duration: "4 weeks",
};
for (const key in course) {
    console.log(key);

}

// use Object.entries() to print all key-value pairs as:

let courses = {
    title: "javascript",
    duration: "4 weeks",
};
Object.entries(courses).forEach((val) => {
    console.log(val[0] + " : " + val[1]);
});