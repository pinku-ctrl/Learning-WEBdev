- Two jargons:
  1. Side Effects -->> In React, the concept of side effects encompasses any operations that reach outside the functional scope of a React component. These ops can affect other components, interest with the browser, or perform asynchronous data fetching
  Eg: setTimeout, fetch, setInterval, document.getElementById("").innerHTML = ""
  2. Hooks -->> are a feature to use state and other React features without writing a class. They enable functional components to have access to stateful logic and lifecycle features, which were previously only possible in class components. This led to a more concise and readable way of writing components in React.
  - Common hooks:
  1. `useState`-->> Let's u describe the state of ur app, whenever state updates, it triggers a re-render which finally results in a DOM update
  2. `useEffect`-->> is a feature in React, a popular JS lib for building user interfaces. It allows u to perform side effects in function commponents. Side effects are ops that can affect other components or can't be done during rendering , such as data fetching, subscriptions, or manually changing the DOM in React components.
   - It provides same purpose as `componentDidMount`, `componentDidUpdate`, `componentWillUnmount` in React class components, but unified into single API.
   - Dependency array-->> When should the callback fn rn -->> it usually takes state var as input/condition
  3. `useMemo`-->> Memoisation-->> **It means remembering some output given some input and not computing it again** 
    - useMemo -->> function only run when value changes
  4.` useCallback` -->> Is a hook in React, a popular JS lib for building user interfaces. It is used to memoize func, which can help in optimising the performance of your application, especially in cases involving child components that rely on `reference equality` to prevent unnecessary renders.
  5. `useRef`-->> let's u change the dom using document manipulation.
  6. `useContext`
