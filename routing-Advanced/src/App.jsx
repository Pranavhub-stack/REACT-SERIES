import React from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import About from './pages/About'
import Home from './pages/Home'
import Product from './pages/Product'

import { Route, Routes } from 'react-router-dom'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />
         <Routes>
          <Route  path='/' element={<Home/>} />
           <Route path='/about' element={<About/>} />
            <Route  path='/Product' element={<Product/>} />
            <Route path='*' element={<NotFound/>} />

         </Routes>
    
      <Footer />
    </div>
  )
}

export default App