// dom manipulation
// Dom Tree Stucture: node,element,text.comments

// selecting elements: getElementById,getElementsByClassName,
// querySelector,querySelectorAll this two are currently used in industry;

//  dom samjhana hai karna dom manipulation krna hai

// dom manipulation what you learn need
// html se element select karna
let heading = document.querySelector("h1");
console.dir(heading);
// text badalna
heading.textContent = "Hello Ritik keep doing coding....";
// textContent,innerText = text change krta hai
// innerHtml = html likhne mai help krta hai
// html badalna
// css  badalna
// attribute -> Attribute manipulation :  getAttribute,setAttribute,removeAttribute

let a = document.querySelector("a");
a.setAttribute("href", "http://www.google.com");
console.log(a.getAttribute("href"));
console.log(a.removeAttribute("href"));
// event listeners

// Dynamic DOM manipulation: createElement,appendChild,removeChild,prepend

let ee = document.createElement("h1");
ee.textContent("hello bhai coming form js");

// append/prepend karo jaha bhi element chahiye vaha append matlb baad or prepend matlb phele mai




// Style updates via .style and classList(add,remove,toggle)

