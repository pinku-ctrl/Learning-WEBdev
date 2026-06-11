//* Primitive Datatypes: all are call by value -->> data not by memory ref / actual but by copy and
                        //* changes to them make change in copy
//* 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

//* JS -->> Dynamically typed or statically typed -->> it is dynamically typed
const scoreValue = 100.3;
const score = "hero";

const isLoggedIn = false;
const outsideTemp = null;
let userEmail;//* undefined

const id = Symbol('123');
const anotherId = Symbol('123');

console.log(id == anotherId);

const bigNumber = 22434223344242424n;//* bigInt
console.log(bigNumber);

//* Reference Type (Non primitive) -->> memory references are given to them
//* Array, Objects, Functions
//* In general object datatype
const hereos = ["shaktiman", "naagraj", "doga"];

let myObj = {
    name : "Pinkesh",
    age : 23,
}

const myFunc = function(){
    console.log("Hello World");
}

console.log(typeof bigNumber);
console.log(typeof scoreValue);
console.log(typeof outsideTemp);
console.log(typeof myFunc);//* functional object
console.log(typeof id);

//******************************************************************

//* Stack (Primitive)-->> get copy here, Heap(Non-Primitive) ->> get original / reference

let myName = "Pinkesh";

let anotherName = myName;
anotherName = "Chinu";

console.log(myName);
console.log(anotherName);//* Doesn't changes since it get's it's copy

let user = {
    name : "Pinkesh", 
    email : "abc@gmail.com",
}

let userTwo = user;

userTwo.email = "def@gmail.com";

console.log(user);
console.log(userTwo);//* Changes since it gets same memory reference as in user so if user changes it 
//* it also changes




