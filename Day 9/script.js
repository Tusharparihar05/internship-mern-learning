/*let heading = document.getElementById("heading");
console.dir(heading);

let button = document.getElementById("myId");
console.dir(button);
let headings = document.getElementsByClassName("heading");
console.dir(headings);

let para = document.getElementsByTagName("p");
console.dir(para);



let felements = document.querySelector("p");
console.dir(felements);

let allelements = document.querySelectorAll("p");
console.dir(allelements);


let div = document.querySelector("div");
console.dir(div);



let h2 = document.querySelector("h2");
console.dir(h2.innerText);
h2.innerText =h2.innerText+ " from my college";

*/
let divs = document.querySelectorAll(".box");
console.log(divs[0]);


let idx = 1;

for (let div of divs) {
    console.log(div.innerText);
    div.innerText = `new unique value ${idx}`;
    idx++;
}



/*divs[0].innerText = "new unique value 1";
divs[1].innerText = "new unique value 2";
divs[2].innerText = "new unique value 3";
*/