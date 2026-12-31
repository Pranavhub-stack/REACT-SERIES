import React from 'react'

const Navbar = () => {
    return (
    <div className='flex items-center py-4 px-8 bg-cyan-900 justify-between'>
        <h2 className='text-xl font-bold'>Sheriyans</h2>
        <div className='flex gap-8'>
        <a className='text-lg font-bold' href='/'>Home</a>
        <a className='text-lg font-bold' href='/about'>About</a>
        <a className='text-lg font-bold' href = '/product'>Product</a>
        </div>
    </div>
    )
}

export default Navbar
