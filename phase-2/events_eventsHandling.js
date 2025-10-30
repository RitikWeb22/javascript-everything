// browser main page par kuch bhi harkat raise krne ka matlb event raise karna hota hai event

// event matlb hota hai kuch action hua
// event listenr ka mtlb apne koi action ka reaction diya

// select the paragraph first
// realise karo kya hoga paragrah

// Element.addEventListener("event name",function)
// this is the way

// function func(params) {
//     p.style.color = "yellow"
// }
// p.addEventListener("dbclick", func);
// p.removeEventListener("dbclick", func);

// common event -> click,input,change,submit,mouseover,keyup


// input -> kisi bhi parkar ka change hua usse input kehete hai
// let input = document.querySelector("input");

// input.addEventListener("input", (val) => {
//     if (val.data !== null) {
//         console.log(val.data);
//     }
// });

// change event tab chalta hai jab aapka koi input select ya textarea mai koi change hojaaige

// let sel = document.querySelector("select");
// let h1 = document.querySelector("h1");

// sel.addEventListener("change", (delt) => {
//     console.log(delt.target.value);
//     h1.textContent = `Your ${delt.target.value} Device Selected`;

// });



// key

// let head = document.querySelector("h1");

// window.addEventListener("keydown", (e) => {
//     if (e.key === " ") {
//         head.textContent = "SPC";
//     } else {
//         head.textContent = e.key;
//     }
// });

// btn project

// let btn = document.querySelector("#btn");
// let inp = document.querySelector("input");
// let head = document.querySelector("#heading");

// btn.addEventListener("click", () => {
//     inp.click();
// });
// inp.addEventListener("change", (delt) => {
//     let file = delt.target.files;
//     if (file) {
//         head.textContent = file[0].name;
//     }
// });

// make it a form and a dyanmic card

// let form = document.querySelector("form");
// let inp = document.querySelectorAll("input");
// let main = document.querySelector("#main");

// form.addEventListener("submit", (e) => {
//     e.preventDefault();
//     // console.log(inp[0].value);
//     let cardGroup = document.querySelector(".card-group");
//     let card = document.createElement("div");
//     let profile = document.createElement("div");
//     let img = document.createElement("img");
//     let h3 = document.createElement("h3");
//     let h5 = document.createElement("h5");
//     let p = document.createElement("p");

//     card.classList.add("card");
//     profile.classList.add("profile");
//     img.setAttribute("src", inp[0].value);
//     h3.textContent = inp[1].value;
//     h5.textContent = inp[2].value;
//     p.textContent = inp[3].value;

//     cardGroup.appendChild(card);
//     card.append(profile, h3, h5, p);
//     profile.appendChild(img);
//     main.appendChild(cardGroup);


// });

// mouseover and out

let box = document.querySelector("#main");


// box.addEventListener("mouseover", () => {

//     box.style.backgroundColor = "yellow";

// });
// box.addEventListener("mouseout", () => {

//     box.style.backgroundColor = "red";

// });

// MOUSE MOVE
// mouse move x and y axis pr move krwata hai isse use krne ke liye window use krna padta hai or jisko move krwana hai vo bhi position absolute hona chahiye

// window.addEventListener("mousemove", (dets) => {
//     // console.log(dets.clientX, dets.clientY);
//     box.style.top = dets.clientY + "px";
//     box.style.left = dets.clientX + "px";
// });

// event object, target,type,prevent default

// event Object
// event.addEventListener("submit", (dets -> ye event object hai) => {
//     // dets.target - matlb konse element ko target kiya
//     // dets.type - kya event laga hai uspr jaise ismai submit hai

// })


// event bubbling - jispr event aayega agar uspr listener nhi hua tho hamara event uske parent pr listener dundega aur aise karte karte upper ki traf move karega;

// let ul = document.querySelector("ul").addEventListener("click", (dets) => {
//     // console.dir(dets.target);
//     dets.target.classList.toggle("ls");
// });

// event capturing

// let ul = document.querySelector("ul").addEventListener("click", (dets) => {
//     // console.dir(dets.target);
//     dets.target.classList.toggle("ls");
// },true);


// live count
// let inp = document.querySelector("input");
// let span = document.querySelector("span");
// inp.addEventListener("input", () => {
//     let count = span.textContent = 20 - inp.value.length;

//     if (count < 0) {
//         span.style.color = "red";
//     }
//     if (count > 0) {
//         span.style.color = "white";
//     }
// });