import React, { useEffect } from 'react'
import  {useState} from 'react'
import Home from './Component/Home'
import About from './Component/About'

const App = () => {
    const [toggle,setToggle] = useState(false);
    const [Count, setCount] = useState(0)

  useEffect(()=>{
    console.log("Hello Akash");
},[Count])
  
console.log("App rendering....");
    return (
    <div>
          <h1>App</h1>

{ toggle ? <Home/> : <About/>}
    
      <button onClick={()=> setToggle((prev)=> !prev)}>Change</button>
      <button onClick={()=> setCount(Count + 1)}>Increment</button>
    </div>
  )
}

export default App
