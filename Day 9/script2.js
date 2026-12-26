// let btn1 = document.querySelector("#btn1");

// btn1.onclick = (evt)=>
// {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
// }

// btn1.addEventListener("click", (evt)=>{
//     console.log("Btn1 was clicked -handler 1");
    
// });

// btn1.addEventListener("click", ()=>{
//     console.log("Btn1 was clicked - handler2");
// });

// const handler3 =   ()=>{
//     console.log("Btn1 was clicked - handler3");
// };


// btn1.addEventListener("click", ()=>{
//     console.log("Btn1 was clicked - handler4");
// });


// btn1.removeEventListener("click",handler3)

// let div = document.querySelector("div");
// div.onmouseover = (ev)=>{
//     console.log("you are on box1");
//     console.log(ev);
//     console.log(ev.type);
//     console.log(ev.target);
// }

let modeBtn = document.querySelector("#mode");
let curr = "light";
let body = document.querySelector("body");

modeBtn.addEventListener("click", () => {

    if (curr === "light") {
        curr = "dark";

        body.classList.remove("light");
        body.classList.add("dark");
    }
    else {
        curr = "light";

        body.classList.remove("dark");
        body.classList.add("light");
    }

    console.log(curr);
});