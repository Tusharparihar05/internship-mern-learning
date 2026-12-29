const URL = "https://dummyjson.com/products";

let promise = fetch(URL);

console.log(promise);
const titlePara = document.querySelector("#title");
const btn = document.querySelector("#btn");

const getFacts = async () => {
    console.log("Getting response ....")
let response = await fetch(URL);
console.log(response);
let data = await response.json();
console.log(data);
titlePara.innerText = data.products[0].title



};

btn.addEventListener("click",getFacts());

