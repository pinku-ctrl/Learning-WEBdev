import React from 'react';
import {useState} from 'react'
//state and components
//* This a global variable and can't be seen as a state until u define in react way
//* so that react can watch it
// let state = {
//   count: 0
// }
function App() {

    const [count, setCount] = useState(0);//* [1, 2]
    // console.log(count);
    // console.log(setCount);
    // function onClickHandler() {
      // count++;//* not a correct way to increment rather we have a func to call that
    //   setCount(count + 1);
      // state.count++;
      // console.log(state.count);
    // }
    return (
      <div>
        {/* {<button onClick = {onClickHandler}>Counter {count}</button>} */}
        <CustomButton count = {count} setCount = {setCount}></CustomButton>
        <CustomButton count = {count + 1} setCount = {setCount}></CustomButton>
        <CustomButton count = {count - 1} setCount = {setCount}></CustomButton>
        <CustomButton count = {count + 100} setCount = {setCount}></CustomButton>
      </div> 
    )
 
}

// component
function CustomButton(props) {
    function onClickHandler() {
      props.setCount(props.count + 1);
    }
    //* earlier this is written like this
    //* initially react uses createElement, document.appenChild...
    // reurn React.createElement(
    //   'button',
    //   { onClick: onClickHandler },
    //   `Counter ${props.count}`
    // );
    //* Syntacical Sugar
    return <button onClick={onClickHandler}>
      Counter {props.count}
    </button>
}
export default App
