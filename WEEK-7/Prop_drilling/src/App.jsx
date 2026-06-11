import { useState } from 'react'
import {  CountContext } from "./Context"
import { useContext } from 'react'
function App() {
  const [count, setCount] = useState(0)

  //* wrap anyone that wants to use the teleported value inside a provider
  return (
    <CountContext.Provider value={{count, setCount}}>
      <>
        <Count/>
      </>
    </CountContext.Provider>
  )
}
//? Here if we want that count doesn't passed as prop
//? in this parent component rather than passing directly 
//? to the children components CountRenderer and Button


function Count() {
    //? Still re-renders
    console.log("Count get rendered")
    return <div>
      <CountRenderer/>
      <Button />      
    </div>
}

function CountRenderer() {
    // console.log("CountRenderer renders")
    const {count}= useContext(CountContext)
    return <div>
      {count}
    </div>
}
function Button() {
    // console.log("button renders")
    const {count, setCount} = useContext(CountContext)
    return <div>
      <button onClick={() => {
        setCount(count + 1)
      }}>
        Increment
      </button>
      <button onClick={() => {
        setCount(count - 1)
      }}>
        Decrement
      </button>
    </div>
}
export default App
