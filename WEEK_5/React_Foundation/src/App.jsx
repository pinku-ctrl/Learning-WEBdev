//! hook
import { use } from "react";
import { useState } from "react";
//* this we need to import in order to react to lookup for state to watch

//state and components
// let state = {
//   count : 0
// }
//* we can't do like this state.count since we don't have any state
function App() {

  const [count, setCount] = useState(0); //* [1, 2] 
  // console.log(count)
  // console.log(setCount)
  //* Here if we see react doesn't see any state by itself and that's why it's not rerendering it at all
  // function onclickHandler() {
    // alert("hi")
    // state.count++;
    // console.log(state.count)
  //   //* count++ --> this is not the right way to do this 
  //   setCount(count + 1);
  // }
  //! u need to put the dynamic variables inside the curly braces in order to use them in react components
  // return (
  //   <div>
  //     <button onClick={onclickHandler}> Counter {count}</button>
  //   </div>
  // )
  
  return (
    <div>
        <CustomButton count={count + 2} setCount= {setCount}></CustomButton>
        <CustomButton count={count - 1} setCount= {setCodunt}></CustomButton>
    </div>
  )
  //* here we can pass state varibles as input Eg ->>> props
  //* component
  function CustomButton(props) {

    function onclickHandler() {
      props.setCount(props.count + 1);
    }

    return <button onClick={onclickHandler}>
      Counter {props.count}
    </button>
  }
}
export default App
