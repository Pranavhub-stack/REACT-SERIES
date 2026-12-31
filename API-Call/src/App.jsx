import React from 'react'

const App = () => {
   
  
  function getData(){
    const response = fetch ( 'https://jsonplaceholder.typicode.com/posts/1')
    console.log(response);
    
   } 

   const data = async ()=>{
    const resp  = await fetch("https://jsonplaceholder.typicode.com/posts/1")
    console.log(resp);
    
   }
  return (
    <div>
     <button onClick={getData}>Get Data</button>
     <button onClick={data}>Get Resp</button>
    </div>
  )
}

export default App;
