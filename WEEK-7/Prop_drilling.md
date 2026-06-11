# Prop drilling: Push it down as much as possible
- Before we begin, how do u think one should manage state?
  1. Keep everything in the top level component(C1)
  2. Keep everything as low as possible
   (at the LCA of children that need a state)
- Like in react whenever u need to store some state or define it u should define it in it's Least Common Ancestor so that whenever the state re-render the parent unneccessarily doesn't re-render.
- Either way, u will need to `drill` props down through the Component tree.
- This gets very hard to maintain and highly verbose and Makes code highly unreadable
- Prop drilling doesn't mean that parent re-renders children It just means the syntactic uneasiness when writing code.
- `The Problem with passing props`
  - Passing props is a great way to explicitly pipe data through ur UI tree to the components that use it
  - But passing props can become verbose and inconvenient when u need to pass some prop deeply through the tree, or if many components need the same prop. The nearest common ancestor could be far removed from the components that need data, and lifting state up that high can lead to a situation called `prop drilling`.
- Wouldn't there be great if there is a way to `teleport` data to the components in the tree that need it without passing props? with React's contextAPI feature, there is.
# ContextAPI is the solution to the above problem and let's u skip prop drilling and teleport state variables.
- If u use contextAPI, u're pushing ur state mgmt outside the core react components
- `reducer/useReducer`
- Why do u use ContextAPI ??
  - To make rendering more performent or reduces re-render(No)
  - To make syntax charm/ get rid of `prop drilling`.(Yes)