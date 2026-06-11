import { RecoilRoot, useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil'
import { countAtom, evenSelector } from './store/atom/Count'
function App() {
  return (
      <RecoilRoot>
        <>
          <Count/>
        </>
      </RecoilRoot>
  )
}

function Count() {
    console.log("re-render")
    return <div>
      <CountRenderer/>
      <Button />      
    </div>
}

function CountRenderer() {
    //* here we only need value and not to update
    const count = useRecoilValue(countAtom)
    return <div>
      {count}
      <EvenCountRenderer/>
  </div>
}

function EvenCountRenderer() {
  // const count = useRecoilValue(countAtom);
  const isEven = useRecoilValue(evenSelector)
  //* this is like cleaner syntax as compared to above 
  //* it is completely dependent on count 
  // const isEven = (count % 2 == 0);
  // const isEven = useMemo(() => {
  //   return count % 2 == 0
  // }, [count])
  
  return <div>
      {/*count % 2 === 0*/ isEven ? "It is even":null}
  </div>
}
function Button() {
    console.log("re-render")
    //? We can also make them away from re-rendering
    //* since it only need update(setCount) not necessarily count
    //setCount(c => c + 1)
    //setCount(count => count + 1)
    // const [count, setCount] = useRecoilState(countAtom);
    const setCount = useSetRecoilState(countAtom);
    return <div>
      <button onClick={() => {
        setCount(c => c + 1)
      }}>
        Increment
      </button>
      <button onClick={() => {
        setCount(c => c - 1)
      }}>
        Decrement
      </button>
      {/* {count % 2 === 0 && <div>It is even</div>} */}
    </div>
}
export default App