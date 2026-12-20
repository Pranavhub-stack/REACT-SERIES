import React from 'react'

const Card = (props) => {

    console.log(props);
  return (
    <div className = "Card">
        <img src="https://images.unsplash.com/photo-1581382575275-97901c2635b7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Pranav Chaudhari" />
        <h1>{props.user}</h1>
        <p>Hello, I am Pranav Chaudhari.</p>
        <button>View Profile</button>
      </div>
  )
}

export default Card
