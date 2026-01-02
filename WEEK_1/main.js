console.log('Hello World!');
// var a=1;
// a=2;
// let a=1;
// a=2;
// const a=1;
// a=2;
let firstName="Pinkesh"
let age=20;
let isMarried=true;
// console.log("This person is " + firstName +" and his age is "+ age);
if(isMarried == true){
    console.log(firstName + " is married.")
}else{
    console.log(firstName + " is not married.")
}

//for loop
let answer = 0;
for(let i = 0 ; i <= 1000; i++){
    answer += i;
}
console.log(answer)

//Arrays

const persons=["pinkesh","ram"];
const ages=[21,22,23,24,25,26,100];

for(let i = 0 ;i < ages.length; i++){
    if(ages[i] % 2 == 0){
        console.log(ages[i]);
    }
}
let min=ages[0];
for(let i=0;i<ages.length;i++ ){
    if(ages[i]<min){
        min=ages[i];
    }
}
console.log(min);
//objects:
const data={
    fn:"Pinkesh", 
    gender:"Male"
}

console.log(data["fn"]);

// Arrays of Objects

const datas=[
    {
        fn:"Guru",
        gender:"male"
    },
    {
        fn:"Pinky",
        gender:"female"
    },    
    {
        fn:"raja",
        gender:"male"
    }
]

for(let i=0;i<datas.length;i++){
    if(datas[i]["gender"] == "male"){
        console.log(datas[i]["fn"]);
    }
}

//functions

function findSum(a,b){
    //do things based on the input and return an output
    return a + b;
}
const value=findSum(1,2);
console.log(value);

// callback functions

function sum(num1,num2,fnToCall){
    let result = num1 + num2;
    // return result;
    //displayResult(result);
    fnToCall(result);

}

function displayResult(data) {
    console.log("Result of th sum is " + data);
}

function displayResultPassive(data) {
    console.log("Sum's result is : " + data);
}

// ur only allowed to call one fuction after this 
//How will u displayResult of a sum

// const ans = sum(1,2);
// displayResult(ans);

const ans = sum(1,2,displayResult);//callbacks--> here one thing to note is that u have to use name of the function to call rather then call it with ()