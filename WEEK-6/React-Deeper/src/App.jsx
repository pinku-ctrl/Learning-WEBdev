import { useState } from 'react'
import { useEffect} from 'react'
import { memo } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'   

//* It can be React.Fragment, div, or nothing also fine(<>) --> doesn't introduce any extra DOM element
//? Also can do import {Fragment} from 'react' 

//* Bad re-rendering -->> Dynamic websites requires to minimise re-renders as much as possible

// function App() {
//   const [title, setTitle] = useState("pinkesh")
//   return ( 
//        <>
//         <button onClick={updateTitle}>click me to change the title</button>
//         <Header title={title}></Header>
//         <Header title="Raman"></Header>
//        </>
//   )
  
//   function updateTitle() { 
//         setTitle(Math.random);
//   }

// }

// function Header({title}) {
//   return <div>
//      My name is {title}
//      {console.log("re-render")}
//      {/* this actually re-renders twice when the first title changes second one also changes */}
//   </div>
// }

//* Optimised re-render one way:
//* Pushing the state down
// function App() {
//   return ( 
//     <>
//         <UpdateHeader></UpdateHeader>
//         <Header title="Raman"></Header>
//         <Header title="Chiku"></Header>
//         <Header title="Rakesh"></Header>
//         <Header title="Shreeya"></Header>
//     </>
//   )
// }

// function UpdateHeader() {
//   const [title, setTitle] = useState("pinkesh")
  
//   return <>
//     <button onClick={updateTitle}>click to update title</button>
//     <Header title={title}></Header>
//   </> 

//   function updateTitle() { 
//         setTitle(Math.random);
//   }
// }

// function Header({title}) {
//   return <div>
//      My name is {title}
//   </div>
// }

//* Most better way: useMemo --> which let's u skip re-rendering whenevers props are unchanged. but still the parent re-renders

// function App() {
//   const [title, setTitle] = useState("pinkesh")
//   return ( 
          //* re-renders happen even with this <> but not with <div> parent 
//        <>
//         <button onClick={updateTitle}>click me to change the title</button>
//         <Header title={title}></Header>
//         <Header title="Raman"></Header>
//         <Header title="Raman"></Header>
//         <Header title="Raman"></Header>
//         <Header title="Raman"></Header>
//        </>
//   )
  
//   function updateTitle() { 
//         setTitle(Math.random());
//   }

// }
// //* This lets u memoise the required function
// const Header = memo(function Header({title}) {
//   return <div>
//      My name is {title}
//   </div>
// })

//TODO app

// let counter = 4;
// function App() {
//   const [todos, setTodos] = useState([{
//     id: 1,
//     title: "Go to gym",
//     description: "At 7 am"
//   }, {
//     id: 2,
//     title: "Go to gym",
//     description: "At 7 am"
//   }, {
//     id: 3,
//     title: "Go to gym",
//     description: "At 7 am"
//   }])
//   return ( 
//        <>
//         <button onClick={addTodo}>Add a new Todo</button>
//         {todos.map(function(todo) { 
//           return <Todo key ={todo.id} title={todo.title} description={todo.description}></Todo>
//         })}
//        </>
//   )

//   function addTodo() {
//     setTodos([...todos,{
//       id: counter++,  
//       title: Math.random(),
//       description: Math.random()
//     }])
//   }
// }

// function Todo({title, description}) {
//   return <div>

//      <h2>
//        {title}
//      </h2>

//      <h3>
//        {description}
//      </h3>
//   </div>
// }

//* Wrapper Components

//* one way to do it

// function App() {
//   return <div>
//     <CardWrapper innerComponent = {<TextComponent/>} />
//     <CardWrapper innerComponent= {<TextComponent2/>} />
//   </div>
// }

// function CardWrapper({innerComponent}) {
//     return <div style = {{border: "2px solid black", padding: 20}}>
//       {innerComponent}
//     </div>
// }

// function TextComponent() {
//     return <div>
//       hi there!
//     </div>
// }

// function TextComponent2() {
//     return <div>
//       hi there2!
//     </div>
// }

//* real wrapper and clear way
function App() {
  return <div>
    {/* <CardWrapper TextComponent= {<TextComponent />}/> */}
    <CardWrapper>
       <TextComponent/>
       <div>
          Ram
       </div>
    </CardWrapper>
    <CardWrapper>
      hi there two
    </CardWrapper>
  </div>
}

function TextComponent() {
  return <div>
    hi! there
  </div>
}
// function CardWrapper({TextComponent}) {
//    return <div style={{border:"2px solid black"}}>
//     {TextComponent}
//    </div>
// }

function CardWrapper({children}) {
   return <div style={{border:"2px solid black", padding: "20px", margin: "10px"}}>
    {children}
   </div>
}

//* People Info/data

// function App() {
//   const [datas, setData] = useState([])

//   useEffect(() => {
//     setInterval(function(){
//     fetch("https://fakerapi.it/api/v1/persons")
//      .then(async function(res) {
//         const json = await res.json();
//         setData(json.data)
//      })
//   } ,10000)
//   }, [])

//   return ( 
//        <>
//         {datas.map(function(data) { 
//           return <Person key ={data.id} firstName={data.firstname} lastName={data.lastname}></Person>
//         })}
//        </>
//   )
// }

// function Person({id, firstName, lastName}) {
//   return <div>
//      <h2>
//        {id}
//      </h2>

//      <h3>
//        {firstName} {lastName}
//      </h3>
//   </div>
// }
export default App