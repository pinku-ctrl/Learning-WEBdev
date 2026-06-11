// console.log(2 > 1);
// console.log(2 >= 1);
// console.log(2 < 1);
// console.log(2 == 1);
// console.log(2 != 1);

// console.log("2" > 1);
// console.log("02" > 1);

//* The reason is that an equality check  == and comparisions > < >= and <= work differently
//* Comparisions converts null to a number treating it as 0
//* That's how the result
console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);

console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined >= 0);

//* ===

console.log("2" == 2);
console.log("2" === 2);//* same value but different datatype

