import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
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
  const [counter, setCounter] = useState(0);
  const [value, valueSum] = useState(1);
  const [newvalue, newvalueSum] = useState(1);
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

  let count = useMemo(() => {
    let finalCount = 0;
    for (let i = 1; i <= value; ++i) {
      finalCount = finalCount + i;
    }
    return finalCount;
  }, [value]);

  return (
    <>
      <input
        onChange={(e) => {
          valueSum(e.target.value);
        }}
      ></input>
      <br />
      <br />
      {/* <div>Sum is {count}</div> */}
      {/* <div> Sum is {newvalue}</div> */}
      <div> Sum is {value}</div>

      <br />
      <br />
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        {" "}
        Count {counter}
      </button>
    </>
  );
}
export default App;
