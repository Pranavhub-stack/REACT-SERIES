import React from 'react'
import { useEffect } from 'react';

const About = () => {
    console.log("About rendering...");


 useEffect(() => {
   let timer = setInterval(()=>{
    console.log("Hello");
    
   },1000)
 
   return () => {
    console.log("me ja reha hu about");
    
     clearInterval(timer)
   };
 }, []);
 


  return (


    <div>
      <h1>About</h1>
    </div>
  );
};

export default About
