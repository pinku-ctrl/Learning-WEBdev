import { useCallback, useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { memo } from "react";


// function App() {
//     const [todos, setTodos] = useState([]);

//     useEffect(() => {
//         setInterval(() => {
//             fetch("https://fakerapi.it/api/v1/persons")
//         .then(async (res) => {
//             const json = await res.json();
//             setTodos(json.data);
//         })
//         }, 5000)
//     })
//     return <div>
//         {todos.map(todo => <Todo key = {todo.id} title = {todo.firstname} description={todo.lastname} />)}
//     </div>
// }

// function Todo({title, description}) {
//     return <div>
//         <h1>
//             {title}
//         </h1>

//         <h2>
//             {description}
//         </h2>
//     </div>
// }
// function App() {
  //* useEffect()
  //   const [button, setButton] = useState(1);
  //   return (
  //     <>
  //       <button onClick={() => setButton(1)}>1</button>
  //       <button onClick={() => setButton(2)}>2</button>
  //       <button onClick={() => setButton(3)}>3</button>
  //       <button onClick={() => setButton(4)}>4</button>
  //       <Person id={button} />
  //     </>
  //   );
  // }

  // function Person({ id }) {
  //   const [datas, setData] = useState([]);

  // useEffect(() => {
  //     axios
  //       .get(`https://fakerapi.it/api/v1/persons?_quantity=${id}`)
  //       .then(function (response) {
  //         setData(response.data.data);
  //       });
  // }, [id]);
  // useEffect(() => {
  //   axios
  //     .get(`https://fakerapi.it/api/v1/persons?_quantity=${id}`)
  //     .then(function (response) {
  //       setData(response.data.data);
  //     });
  // }, [id]); //* we have "id" as dependency array since if this isn't then it renders only the first time

  // return (
  //   <>
  //     {datas.map(function (data, index) {
  //       return (
  //         <h3 key={index}>
  //           {data.firstname} {data.lastname}
  //         </h3>
  //       );
  //     })}
  //   </>
  // );

  //*useMemo()
  //? Problem with this approach is that u have to render this expensive for loop even though value remains unchanged
  //? One solution is useEffect--> But here also there is extra re-render
  //? Optimal solution->> useMemo -->> function only run when value changes
  // const [counter, setCounter] = useState(0);
  // const [value, valueSum] = useState(1);
  // const [newvalue, newvalueSum] = useState(1);
  // let count = 0;
  // for (let i = 1; i <= value; ++i) {
  //   count = count + i;
  // }
  // useEffect(() => {

  //   let count = 0;
  //   for (let i = 1; i <= value; ++i) {
  //     count = count + i;
  //   }
  //   newvalueSum(value);
  // }, [value]);

  // let count = useMemo(() => {
  //   let finalCount = 0;
  //   for (let i = 1; i <= value; ++i) {
  //     finalCount = finalCount + i;
  //   }
  //   return finalCount;
  // }, [value]);

  // return (
  //   <>
  //     <input
  //       onChange={(e) => {
  //         valueSum(e.target.value);
  //       }}
  //     ></input>
  //     <br />
  //     <br />
  //     {/* <div>Sum is {count}</div> */}
  //     {/* <div> Sum is {newvalue}</div> */}
  //     <div> Sum is {value}</div>

  //     <br />
  //     <br />
  //     <button
  //       onClick={() => {
  //         setCounter(counter + 1);
  //       }}
  //     >
  //       {" "}
  //       Count {counter}
  //     </button>
  //   </>
  // );

  //* useCallback 
  //* here we defined a which doesn't change and used below but when the component rerender Demo doesn't since it's same(a)
  //* this is bcoz they are referential equality to each other (a == b)
  //* But when i make it a func it rerenders even though same as they are not refertially equal func a != func b
  //* so when i useCallback instead it doesn't rerender since it surpasses the change in referetial equality as it changes
  //* It just let's u memoise the func that's the difference from useMemo
  // var a = 1;

  // function a() {
  //   console.log("hi there");
  // }

  // const a = useCallback(function() {
  //      console.log("hi there!");
  // },[])
  // const [count, setCount] = useState(0);

  // return <>
  //    <button onClick={function() {
  //     setCount(count + 1)
  //    }}> Count {count}</button>
  //    <br/>
  //    <Demo a = {a}/>
  // </>
  
    //   const [count, setCount] = useState(0);

      // function logSomething() {
      //   console.log("child clicked");
      // }
      
      //* this saves the child from rerender if counter increases
    //   const logSomething = useCallback(function logSomething() {
    //     console.log("child clicked");
    //   }, [])

    //   return <>
    //       <Child inputfunction = {logSomething} />
    //       <button onClick={() => {
    //           setCount(count + 1)
    //       }}> Count {count}</button>
    //   </>
// } 

// const Demo = memo(function({a}) {
//   console.log("rerender");
//   return <>
//     hi there!
//   </>
// })

// const Child = memo(({inputfunction}) => {
//     console.log("child rerender");
    
//     return <>
//        <button onClick={inputfunction}>Button Clicked</button>
//     </>
// })

//* UseRef
//* It let's u change the dom using documents tools and all
// function App() {
    
//     const [incomeTax, setIncomeTax] = useState(20000);

//     const divRef = useRef();

//     useEffect(() => {
//         setTimeout(() => {
//             divRef.current.innerHTML = "10"
            // document.getElementById("income").innerHTML = 10
//         }, 5000);
//     },  []);

    
//     return (
//         <div>
//             hi there, your income tax returns are <div /*id = "income"*/ ref = {divRef}>{incomeTax}</div>
//         </div>
//     )
// }

export default App;