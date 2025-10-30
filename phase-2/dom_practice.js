// Q1 What is the DOM? How does it represent the html structure?
//  Ans: Dom is a Document Object Model its Represent the html as a tree structure and everything is a nodes.

// Q2 Name the types of nodes in the Dom tree.
// Ans:  the types of nodes in the Dom tree are node,Elements,text,comments.

// Q3 What's the Difference Between an element node and a text node
// Ans: Element node is that we make a html element like h1 ,h2 etc, element node ka children.hosakta hai text node ka nahi hota  text node is inside the element node.

// Q4 What is the Difference between getElementById and querySelector?
// Ans: getElementById is only select the id. but the querySelector is select multiple options like , id,class,elements etc.

// when you select and getElementById and querySelector, getElementById you no need to mention # id for name . but querySelector need to mention you select a id #name .
// document.getElementById("abc");
// document.querySelector("#apple");

// Q5  What does getElementsByClassName return? Is it an Array?
// getElementsByClassName is provieded HtmlCollection it very similar to array but its not array . it is creating like that because class name we are use many element as same that why.

// Q6 Use querySelectorAll to select all buttons with class buy-now.
// Ans: Yes because we are using all smilar things to select one line using  querySelectorAll

// document.querySelectorAll(".buy-now")

// Tasks
// T1: Select the heading of a page by ID and chnage its text to welcome to sheriyans
// let heading = document.getElementById("heading");
// let heading = document.querySelector("#heading");
// heading.textContent = "Welcome to sheriyans Coding School";

// T2 Select all <li></li> elements and print their text using a loop.

// let lis = document.querySelectorAll("li");
// lis.forEach((val) => {
//     console.log(val.textContent);
// });

// Q7 What's the difference between innerText,textContent,and innerHtml?
// Ans: innerText and textContent are same for selecting and text inside the element. innerHtml is help to make elements inside the element

// Q8 when should you use textContent instead of innerText?
// textContent is faster than innerText and recommended way is textContent.

// T3 Select a paragraph and replace its content with:
// {<b>Updated</b> by Javascript}
// let para = document.querySelector("p");
// para.innerHTML = "<b>Updated</b> by Javascript";

//  How do you get the src of an image usng javascript?
// let img = document.querySelector("img").getAttribute("src");
// console.log(img);

// What does setAttribute() do?
// let imgs = document.querySelector("img").setAttribute("src", "https://images.unsplash.com/photo-1761405378558-3688471ba000?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDN8UzRNS0xBc0JCNzR8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=900");
// console.log(imgs);

// Select a link and update its href to point to https:sheriyans.com
// let a = document.querySelector('a').setAttribute("href", "https:sheriyans.com");

// console.log(a);
// add a titie attribute to a div dynamically
// let div = document.querySelector("div");
// div.setAttribute("title", "Some info");
// remove disable attribut to the button

// let btn = document.querySelector("button");

// btn.removeAttribute("disabled");


// what does createElement do ?  what's returned?
// let h1 = document.createElement("h1");


// what's the different between appendChild() and prepend()

// Ans appendChild()  is alway coming in the bottom of body and prepend is alway coming in top of the body.

// let h2 = document.createElement("h2");
// let p = document.createElement("p");
// h2.textContent = "coming form js";
// p.textContent = "coming form js this is paragraph";
// document.body.prepend(h2);
// document.body.appendChild(p);

// can you remove an element using removeChild()

// let parent = document.querySelector("div");
// let child = document.querySelector("div > p");
// parent.removeChild(child);

//  Create a new list item <li>New Task</li> and add it to the end of a <ul></ul>

// let uls = document.querySelector("#uls");
// let list = document.createElement("li");
// list.textContent = "New Task";
// uls.appendChild(list);

// create a new image element with  the placeholder source and add it at the top of a div

// let images = document.createElement("img");
// images.setAttribute("src", "https://images.unsplash.com/photo-1761405378333-9eb3a4658a13?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDR8UzRNS0xBc0JCNzR8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=1000");
// let divrs = document.querySelector("#task8");
// divrs.prepend(images);

// select the first item in a list and delete it from the DOM.
// let ul = document.querySelector('ul');
// let li = document.querySelector('li');
// ul.removeChild(li);

// Q15 How do you change the background color of an element?
// let h1 = document.querySelector("h1");
// h1.style.backgroundColor = "red";

// Q16 What's the difference between .classList.add() and .classList.toggle();
// Ans agar humhe kisi element ko classname deni hai tho  .classList.add() use krte hai , aur .classList.toggle() ka matlb hota hai ki agar class name nhi hai element pr tho add krdo agar hai tho remove krdo like on and off type

// add a highlight class for every even items in the class
// let ul = document.querySelectorAll("ul li:nth-child(2n)");

// ul.forEach((val) => {
//     console.log(val.classList.add("even"));
// });

// //

// ⚡ Level 2: Mini DOM Projects (Without Events Yet)

// // 🧠 1. Auto Profile Card Generator
// let root = document.querySelector('#root');
// let div = document.createElement("div");
// let img = document.createElement("img");
// let h2 = document.createElement("h2");
// let p = document.createElement("p");
// let p2 = document.createElement("p");
// let Heading = document.createElement("h1");

// img.setAttribute("src", "https://images.unsplash.com/photo-1761405378333-9eb3a4658a13?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1065");
// Heading.textContent = "Every thing is coming form Js";
// h2.textContent = "Ritik";
// p.textContent = "Full Stack Developer";
// p.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem consequuntur itaque, obcaecati sunt ad iste deserunt nobis accusamus recusandae provident nisi, doloremque quidem harum dolor voluptas perspiciatis laudantium delectus explicabo?";
// div.classList.add("card");
// img.classList.add("images");
// h2.classList.add("heading");
// root.append(Heading, div);
// div.append(img, h2, p, p2)


// 🌙 2. Simple Theme Switch(Toggle Using Code Only)// 
// document.body.classList.toggle("dark");

// 📝 3. Dynamic Task List;

let unorderlist = document.createElement("ul");
const tasks = ["HTML Practice", "CSS Design", "JS DOM", "React Basics"];

let root = document.body.appendChild(unorderlist);
for (let i = 0; i < tasks.length; i++) {
    let list = document.createElement("li");
    console.log(list.textContent = tasks[i]);
    unorderlist.appendChild(list);
}
