//map, filter, arrow functions

//! Arrow functions:

// function sum(a, b) {
//     return a + b;
// }

// const sum = (a, b) => {
//     return a + b;
// }

// app.get("/", (req, res) => {

// })

// const ans = sum(1, 2);
// console.log(ans);

//* MAP func

//* given an array, give an array which gives back an array in which each value is multiplied by 2
//* [1, 2, 3, 4, 5] -->> [2, 4, 6, 8, 10]

const input = [1, 2, 3, 4, 5]
// function transform(i) {
//     return i * 2;
// }

const ans = input.map(function transform(i) {
    return i * 2;
});

console.log(ans);

//! Filter Func--->> filtering logic function which tooks n and returns true and false based on condition

const ans2 = input.filter(function filtering(n) {
    if(n % 2 == 0) {
        return true;
    }else {
        return false;
    }
})
console.log(ans2)