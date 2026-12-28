import React from 'react'

const App = () => {


  return (
    <div>
      <h1>Hello,Guys</h1>
      <button onClick={function(){
        console.log("Hello guys,I am Button");
        
      }}>Click me</button>
      <button onMouseEnter={()=>{
        console.log("MouseEnter");
        
      }}>Explore Me</button>


        <input onChange={(e)=>{
          console.log(e);
                  }}type="text" placeholder='Enter your Name' />

    </div>
  )
}

export default App
