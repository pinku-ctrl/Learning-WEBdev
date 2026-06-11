import { useState } from "react";

// todo app -->>
//* {
//* todos: [{ id : 1, title: "first todo", completed: false}]
//* }

//! anytime a parent re-render, it's child re-render -->> hooks like React.memo let's u keep away from it
function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      title: "Go to gym ",
      completed: false,
    },
    {
      id: 2,
      title: "Go to party ",
      completed: true,
    },
  ]);
  function addTodo() {
    setTodos([//* Spreads operator     
      ...todos,
      {
        //* this like takes previous array as input and add the new one to it accordingly
        id: 3,
        title: "Go to the room",
      },
    ]);
  }
  return (
    <div>
      <button onClick={addTodo}>Add a random todo</button>
      {/* <Todo id = "1" title = "pinkesh"/> */}
      {/* <Todo id = {todos[0].id} title = {todos[0].title} />
<Todo id = {todos[1].id} title = {todos[1].title} /> */}
      {todos.map(function (todo) {
        return <Todo id={todo.id} title={todo.title} />;
      })}

      <DarkNewTodos todos={todos} />
      {/* <DummyButton></DummyButton> */}
    </div>
  );

  // function DummyButton() {
  //   console.log("re rendered Dummy button");
  //   return <button></button>
  // }
function DarkNewTodos(props) {
  return (
    <div>
      {props.todos.map(function (todo) {
        return (
          <div style={{ background: "black", color: "white" }}>
            <Todo id={todo.id} title={todo.title} />
          </div>
        );
      })}
    </div>
  );
}

function Todo(props) {
  return (
    <div>
      <h1>{props.id}</h1>
      <h2>{props.title}</h2>
    </div>
  );
}
}

export default App;
