// Synchronous->together,one after another sequential 
// only one thing happening at a time 

// Asynchronous->happens in parts 
// multiple things are context switching with each other

//Async and sync functions:

function findSum(n){
    let ans = 0;
    for( let i = 0; i<n; i++) {
        ans += i;
    }
    return ans;
}

function findSumTill100() {
    console.log(findSum(100))
}

//busy waiting

function syncSleep() {
    let a = 1;
    for (let i=0 ; i<1e18; i++) {
        a++;
    }
}
// setTimeout(findSumTill100  , 1000 ); // async function
// console.log("Hello World");

//Other async functions:FETCH AND  .readFile

const fs = require("fs");// exported fs module 
//filesystem module

fs.readFile("a.txt", "utf-8", function(err,data) {
    console.log(data);
});

console.log("hi there");

let a=0 ;

for(let i=0 ; i < 1e7 ; ++i ) {
    a++;
}
//waits for this to execute first

console.log("Hi there 2") ;

//On high level Call stack(In Synchronous this only) web APIs(mostly handled by the browser-like the setTimeout Async funtion )
//  Callback Queue (after Web API call it is in Queue)and event loop--> check for is there something in the queue

// Promises--> Syntactical sugar to make the code more readable

// Until now we only have other people's Asynchronous func How can we create our own??

// Here is one way but it is more like a wrapper But Usually in all Async func u will be on top of js provided Async func like 
// setTimeout or fs.readFile

// const fs = require("fs");

// function pinkeshReadFile(cb) {
//     fs.readFile("a.txt", "utf-8", function(err,data) {
//             cb(data);
//     });
// }

// //callback func to call
// function onDone(data) {
//     console.log(data);
// }

// pinkeshReadFile(onDone)

//Now we are gonna make the async func without using callback func
//Cleaner way-Promises

const fs = require('fs')

//!my own async function --> here actually ur func doesn't go to the webapi's section but rather readFile will go eventually
function pinkeshReadFile() {
    console.log("Inside my file")
    // var p = new Promise(function(resolve) { //here promise is a class 
    return new Promise(function(resolve) {
        console.log("inside Promise")
        fs.readFile("a.txt", "utf-8", function(err, data) {
            console.log("before resolve");
            resolve(data);
        });
    })
    // return p;
}

//callback function to call
function onDone(data) {
    console.log(data);
}

// pinkeshReadFile().then(onDone);
var t = pinkeshReadFile();
console.log(t);//this shows that this func returns new promise
t.then(onDone);

//Now we have Promises which are of three types=> pending, resolved, rejected

var d = new Promise(function(resolve) {
      setTimeout(function() {
          resolve("foo");
      }, 1000)
});

function callback() {
    console.log(d);
}

console.log(d);//here the promise is gonna be pending since it is'nt get resolved 
d.then(callback);//here when promise get resolved then we do whatever is written inside the callback function

//Formal definition of the promise-It is just a class that makes callbacks and async func slightly more readable
let p = new Promise();
console.log(p);
//whenever u create it u need to pass in a func as the first argument which has resolve as the first argument
let p = new Promise(function(resolve) { 
    
});
console.log(p);

//here we have the promise that get immediately resolved
let p = new Promise(function(resolve) {
      resolve("hi there");//-->place for the writer of the async function to do their magic(get ketchup) and call resolve at the end with the data
});

p.then(function() {//--> .then gets called whenever the async function resolves
    console.log(p);
})

//Here we have some different thing 
//Creating an Async function
function pinkeshAsyncFunc() {
    let p = Promise(function(resolve) {// This is the dummy promise that immediately resolves
         resolve(" hi there ");
    });
    return p;
}

//Calling an Async function 
const value = pinkeshAsyncFunc();
value.then(function(data) {
    console.log(data);// Actually logging the data with which the function above resolved with
})


//You actually can, but you will need to pass in a callback which is what promises help u write in a cleaner fashion 

// Simple function

function pinkeshAsyncFunction(callback) {
    setTimeout(callback, 2000);
}

pinkeshAsyncFunction(function() {
    console.log("Hello");
});

//Intimidating Async function(wrapper**)

function pinkeshAsyncFunction() {
    let p = Promise(function(resolve) {
         setTimeout(resolve, 2000)
    });
    return p;
}

const value = pinkeshAsyncFunction();
value.then(function() {
    console.log("Hi There");
})

//Now It's time for Async Await--> again a syntactical sugar Still uses Promises/callbacks under the hood

//Normal Syntax:

function pinkeshAsyncFunc() {
    let p = Promise(function(resolve) {
        //do some async logic here
         resolve(" hi there ");
    });
    return p;
}

function main() {
    pinkeshAsyncFunction.then(function(data) {
    console.log(data);
    });
}

main();

//Async/await Syntax:

function pinkeshAsyncFunc() {
    let p = Promise(function(resolve) {
        //do some async logic here
         resolve(" hi there ");
    });
    return p;
}

async function main() {//-->Any function that wants to use await needs to use async
    //no callbacks no .then syntax
    // pinkeshAsyncFunction.then(function(data) {
    // console.log(value);
    // });
    //here rather then using .then syntax we use await before and get the final value in the variable
    const value = await pinkeshAsyncFunction();//if await is not written here then promise is pending would be written here
    console.log(value);
}

//? Creating ur own Async function using another async function uses a callback

function myOwnSetTimeout(fn, duration) {
    setTimeout(fn, duration);
}

myOwnSetTimeout(function() {
    console.log("Hi There!");
}, 1000)
//? you have created a func where other people can send a callback-->>> callback hell-->> when multiple nested async functions chained together.
//? let's say we have to create a func which logs something after 1s and then waits for 2 sec to log another thing
//! this is very bad nesting
setTimeout(function() {
    console.log("hi there");
    setTimeout(function() {
        console.log("Hey There");
        setTimeout(function() {
            console.log("Hey3 There");
        }, 3000)
    }, 2000)
}, 1000)

//*we can call them neatly as well using async and await->> Promises

//! lets promisify the below async function
//* this returned undefined
function myOwnSetTimeout(callback, duration) {
    setTimeout(function() {
         callback();//* this is what an end user gives to u 
    }, duration);
}
//* here is this is how it is called
myOwnSetTimeout(function() {
    console.log("Hi There!");
}, 1000)
function promisifyMyOwnSetTimeout(duration) {//? here we don't need a callback as above--> how does he know what has 
//? to be done and what to expect here we will return promise just like callback in above 
    const p = new Promise(function(resolve) {//! expects an input to initialise and this is again a callback func eventually
         setTimeout(function(resolve) {
             resolve();//* which is sort of something that i gives to the user that it's done
         }, duration)
    });
    return p;//* this function returns a promise->> which is sort of a class like we have date class
    //TODO: const d = new Date();
    //TODO: d.getMonth();
}

//? async await syntax, promise chaining => get rid of callback hell
//* It returns a promise
const ans = promisifiedMyOwnSetTimeout(1000);
console.log(ans);//! logs Promise Pending
ans.then(function() {
     console.log("timeout is done");
});//* after above is done then do this


//! we have readFile that doesn't return any promise since it's old but we do have fs-promisfy library to do it

//* things we need to know rtn are: do a network call, sleep/wait for some time, read a file and database call
//! 5% => async code, do away with callbacks
//? how to call a promisified function
main();

//Usually they are called on the user side and not on the side where u define an async function