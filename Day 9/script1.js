/*let div = document.querySelector('div');
console.log(div);

let id = div.getAttribute("id");
console.log(id);

let para = document.querySelector("p");
console.log(para.setAttribute("class","newClass"));

let div = document.querySelector('div');
div.style.fontSize = "26px";
div.innerText = "hello";

let newBtn = document.createElement("button");
newBtn.innerText = "click me";
let div = document.querySelector("div");
div.append(newBtn);

console.log(newBtn);


let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i>Hi ,I am New</i>";

document.querySelector("body").prepend(newHeading);
newHeading.remove();*/

let newBtn = document.createElement("button");
newBtn.innerText = "click me";

newBtn.style.color = "white";
newBtn.style.backgroundColor = "red";

document.querySelector("body").prepend(newBtn);

let para = document.querySelector("p");
console.log(para);
para.classList.add("newClass");