import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [datas, setData] = useState([])

  useEffect(() => {
    if(fetchData() = 1){
      axios.get("https://fakerapi.it/api/v1/persons?_quantity=1")
     .then(function(response) {
      setData(response.data.data)
     })
    }else {
      setData("")
    }
  }, [datas])

  return ( 
       <>
        <input type = "number" onChange={fetchData()=e}/>
        {datas.map(function(data) { 
          return <Person key ={data.id} firstName={data.firstname} lastName={data.lastname}></Person>
        })}
       </>
  )
}

function Person({id, firstName, lastName}) {
  return <div>
     <h2>
       {id}
     </h2>

     <h3>
       {firstName} {lastName}
     </h3>
  </div>
}
export default App
