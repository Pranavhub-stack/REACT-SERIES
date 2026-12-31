import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav'>
        <h3>Sheriyans</h3>
      <Link to={"/"}>Home</Link>
     <Link to={"/about"}>About</Link>
      <Link to={"/Con"}>Contact</Link>
    </div>
  )
}

export default Navbar
