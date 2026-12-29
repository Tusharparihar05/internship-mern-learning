/*function hello()
{
    console.log("hello");
}

setTimeout(hello ,4000);*/

//set Time Out

/*console.log("one");
setTimeout (()=>{
    console.log("Hello");
},4000) //TimeOut
console.log("three");
console.log("four");


function sum(a,b)
{
    console.log(a+b);
}

function calculator(a,b,sumCallback)
{
    sumCallback(a,b);
}

calculator(1,2,sum);



  function getData(dataId ,getNextData)
  {
    //2s
    setTimeout(()=>{
        console.log("data",dataId);

        if(getNextData)
        {
            getNextData();
        }
    },2000); 
  }
 
  //callback hell
  getData(1,()=>{
    console.log("getting data 2 ...");
    getData(2 , ()=>{
         console.log("getting data 3 ...");
        getData(3 , ()=>{
             console.log("getting data 4 ...");
            getData(4);
        })
    });
  }); 


 */

// let promise = new Promise((resolve,reject)=>{
//   console.log("I am a promise");
//   reject("some error occured");
  
// })

/*function getData(dataId, getNextData)
{
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success");
        //reject ("error");
        if(getNextData)
        {
            getNextData();
        }
    },2000); 
    });
}



/*const getPromise = () =>{
   return new Promise((resolve,reject) => {
        console.log("I am a promise");
        resolve("success");
       //reject ("network   error");
    })
}

let promise = getPromise();
promise.then((res)=>{
    console.log("promise fulfilled" ,res);
})
promise.catch((err)=>{
    console.log("rejected" ,err);
})
    */


/*
Promise Chaining
function asyncFunc1()
{
    return new Promise((resolve,reject) => {
        setTimeout(() => {
        console.log("some data1");
        resolve("success");
        },4000);
    });
}


function asyncFunc2()
{
    return new Promise((resolve,reject) => {
        setTimeout(() => {
        console.log("some data 2");
        resolve("success");
        },4000);
    });
}

console.log("fetching data 1...");
asyncFunc1().then((res)=>{
console.log("fetching data 2...");
asyncFunc2().then((res)=>{});
});
*/


//callback hell example using promise chaining

/*function getData(dataId, getNextData)
{
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success");
    },1000); 
    });
}

getData(1).then((res)=>{
   return getData(2);
}).then((res)=>{
return getData(3);
}).then((res)=>{
    console.log(res);
});


async function hello(){
    console.log("hello");
}
*/


// function api()
// {
// return new Promise((resolve,reject)=>{
// setTimeout(()=>{console.log("wether dta");
// resolve(200);
//     },2000);
// });
// }

// async function getWeatherData()
// {
//     await api(); //1st
//     await api(); //2nd
// }

//Async - await
function getData(dataId)
{
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success");
    },1000); 
    });
}
async function getAllData() 
{
console.log("getting data1.... ");
await getData(1);
console.log("getting data2.... ");
await getData(2);
console.log("getting data3.... ");
await getData(3);
console.log("getting data4.... ");
await getData(4);
console.log("getting data5.... ");
await getData(5);
console.log("getting data6.... ");
await getData(6);
}


//IIFE Immediately Invoked Function Expression
(async function () 
{
console.log("getting data1.... ");
await getData(1);
console.log("getting data2.... ");
await getData(2);
console.log("getting data3.... ");
await getData(3);
console.log("getting data4.... ");
await getData(4);
console.log("getting data5.... ");
await getData(5);
console.log("getting data6.... ");
await getData(6);
})();