# State Mgmt --> Using Recoil
- A cleaner way to store the state of ur app Until now, the cleanest thing u can do is use the context API.
- It lets u teleport state
- But there are are better solutions that get rid of the problems that Context API has (unnecessary re-renders)
- When we use Recoil we make different folders for components and states(store)
- A state mgmt lib for React. Written by some ex React folks(I think)
- Other popular ones:
  1. Zustand
  2. Redux
  - Has a concept of `atom` to store the state
  - `atom` is the smallest unit of state
  - rather than using `useState` we used state and here also we can update and get
  - Biggest advantage is we can now teleport the states to the components directly and avoid unnecessary re-renders
  - Also let's u manage states separately (store folder)
  - An atom can be defined outside the component
  - Can be teleported to any component

# Recoil
- `RecoilRoot`
- `atom`
- `useRecoilState`-->> gives same as as useState(access to some state and update)
- `useRecoilValue`-->> gives u state or value only not update
- `useSetRecoilState`-->> this only updates the value and no value access
- `selector`-->> A selector represents a piece of derived state or it's something like useMemo that it only does the expensive opertion only when something or count changes and that thing is completely dependent on that variable.