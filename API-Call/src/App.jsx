import axios from 'axios';
import React from 'react'
import { useState } from 'react';

const App = () => {

  const [ respData, setrespData] = useState([])
    
  function getData(){
    const response = fetch ( 'https://jsonplaceholder.typicode.com/posts/1')
    console.log(response);
    
    } 

  const data = async ()=>{
    const resp  = await fetch("https://jsonplaceholder.typicode.com/posts/1")
    console.log(resp);
    
    }

    const getImgdata = async ()=>{
    const response = await axios.get('https://picsum.photos/v2/list')
    console.log(response.data);
    setrespData(response.data)
    
    }
  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <button onClick={data}>Get Resp</button>
      <button onClick={ getImgdata}>Get Imgresp</button>

      {
       respData.map((e,indx)=>{
          return <h2>hello,{e.author}{indx}</h2>
        })
      }
    </div>
  )
}

export default App;
