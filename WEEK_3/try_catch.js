//? Try catch--> Throwing and catching errors in JS 

function getLength(name) {
    return name.length;
}

// const ans = getLength("pinkesh");
// console.log(ans);

//? If I try this -->
// const ans = getLength();//* --> Exception   
// console.log(ans);
// console.log("hi there");//! This never gets printed and control 
//! never reaches here

//* When an exception is raised the process exits since the JS program
//* and doesn't want to proceed anymore 

//? But u might want the program to still continue executing.
//? That is where u can use try catches

//* If no exception occurs, Then it proceeds to line 30  
//* If it occurs, then control reaches the catch 
//! Normal execution proceeds after
try {
    const ans = getLength();//* --> Exception   
    console.log(ans);
}catch(e) {
    console.log("inside catch statement")
}
//* try catch syntax
console.log("hi there")