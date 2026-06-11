// let score = 33
// let score = "33"
// let score = "33abc";
// let score = null;
// let score = undefined;
let score = true;

console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score);
// console.log(typeof score);
console.log(typeof valueInNumber);
console.log(valueInNumber);
console.log(typeof NaN);//* type number
//* "33" => 33
//* "33abc" => NaN
//*  true => 1; flase = 0;

// let isLoggedIn = 1;
// let isLoggedIn = "";
let isLoggedIn = "pinkesh"

let boolenIsLoggedIn = Boolean(isLoggedIn);
console.log(boolenIsLoggedIn);

//* 1 => true; 0 => false
//* "" => false
//* "pinkesh" => true

let someNumber = 33

let stringNumber = String(someNumber)
console.log(typeof stringNumber);

// *************** Operations **********************

let value = 3;
let negValue = -value;
console.log(negValue);

console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2**3);
console.log(2/3);
console.log(2%3);

let str1 = "Pinkesh";
let str2 = " Verma";

let str = str1 + str2;
console.log(str);

console.log("1" + 2);
console.log(2 + "1");
console.log("1" + 2 + 2);
console.log(1 + 2 + "1");
console.log(true);
console.log(+true);
console.log(+"");

let num1, num2, num3;
num1 = num2 = num3 = 2 + 2;

let gameCounter = 100;
// gameCounter++;
++gameCounter;
console.log(gameCounter);