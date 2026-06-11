# React component return

- A component can only return a single top level xml --> *WHY??*
- function App() {
-    return (
-       <Header/> ----->> *WRONG*
-       <Header/>
-    )
- }
  1. It makes easy to do reconcilition
   - Reconciliation is React’s process of figuring out what changed and updating the DOM efficiently.

# Re-rendering in react 
### for mostly dynamic websites *minimising Re-renders* is imp

- A render means that
  1. React did some work to calculate what all should update in this component
  2. The component actually got called(u can put a log to confirm this)
  3. The inspector shows u a bounding box around the component

- It happens when 
  1. A state variable that is being inside a component changes 
  2. A parent component re-render triggers all children re-rendering
   
*Also in react the whole App render whenever the state change func called which leads to  rerender all it's children*

** How can we minimise the no of re-renders in app ??
- first way is to *pushing the state down* --> this means wrap the state inside a function/component which returns the required rendered content to App which is usually the lowest common ancestor
- better way is memo --> which let's u skip re-rendering whenevers props are unchanged.

# Keys in react 
### A key is React’s way to identify the SAME element across renders.

# Wrapper Components
### Wrapper card component that makes inner React comonent as an input

# HOOKS(functions start with "use")->> useState, useEffect, useMemo, useCallback, useRef, useReducer, useContext, useLayoutEffect

*previously we have class type components in which there are lifecycle func defined such as onmountComponent(), onRender() and anytime any component mount goes to onmountComponent() and on render onRender()*

- But now we have useEffect since we don't use class based components rather we use functional components.
- hooks in React are func that allow u to "hook into" React state and lifecycle features from function components

1. useEffect--> useEffect(function(){
    fetch("https://fakerapi.it/api/v1/persons")
     .then(async function() {
        const res = await res.json();
        setTodos(res.data)
     })
  }, [])
  - *here []--> dependency array which tells whether on mount or render here empty means similar to onmount