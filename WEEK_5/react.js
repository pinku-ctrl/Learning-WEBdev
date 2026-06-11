//! Jargons we'll learn today: Jsx, class vs className, static vs dynamic websites,
//! State, components, re-rendering

//* Why do u need React?
//* For static websites, u don't
//* For dynamic websites, these libraries it is easier to do DOM manipulation

//? React is just an easier way to write normal HTML/CSS/JS. It's a new syntax, that under the hood gets converted to HTML/CSS/JS
//! REACT -----npm run build---->> HTML/CSS/JS

//? WHy??
//* People realised it's harder to do DOM manipulation the conventional way.

//* There were libraries that came into the picture that made it slightly easy, but still for a very big app it's very hard (JQuery)
//* Eventually, VueJS/React created a new syntax to do frontends

//* Under the hood, the react compiler convert your code to HTML/CSS/JS

//* Problem with this approach:

//* 1. Too much code you have to write as the developer

//* 2. As your app scales (todo app for eg), this gets
//* harder and harder.
{/* <html>
<script>
function onButtonPress() {
const currentValue = document.getElementById(“btn").innerHTML;
console. log(currentValue.split(" "));
const currentCounter = currentValue.split(" ")[1];
const newCounter = parselnt(currentCounter) + 1;
document.getElementById(“btn").innerHTML = "Counter " + newCounter;
}
</script>
<body>
  <button onclick="onButtonPress()" id="btn">Counter 0</button>
</body>
</html> */}

//? Some react jargons-->> To create a react app, u usually need to worry about two things
//* Creators of frontend frameworks realised that all websites can effectively be divided into two parts
//* State 
//* Components
//* Re-rendering

//? State: -->> An object(JS) that represents the current state of the app 
//? It represents the dynamic things in ur app (things that change)
//? For Eg, the value of the counter
//? For a counter app, it looks like
// {
//   count:1;
// }

//? For Eg, the linkedIn Topbar, it could be something like this:
// {
//   topbar: {                 
//     home: 0,             |
//     myNetwork: "99+",    |
//     jobs: 0,             |--->>> this are react components
//     messaging: 0,        |
//     notifications: 10    |
//   }
// }

//? Components: --->> How a DOM element should render, given a state
//? It is a re-usable, dynamic, HTML snippet that changes given the state

//* --->>> This button is a component It takes the state(currentCount) as an input And is supposed to render accordingly

//! A state change triggers a re-render
//? A re-render represents the actual DOM being manipulated when the state changes

//! Finally u usually have to define all ur components once and then all u have to do is update the state of ur app, React takes care of re-rendering ur app

//? Let's create a counter app using state/components

//! Array destructuring --->
// const arr = [1,2];
// const [a,b] = arr;

//! same as object destructring
// const {name} = {
//        name: "pinkesh",
//        age:13
// }

//? A jsx file is a JS file inside which u can write xml and JS both.
//! npm run build-->> converts the react file to HTML/CSS/JS which can be seen in dist folder
//? now do dist open . -->> dist serve