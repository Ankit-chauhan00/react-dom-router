import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Contacts from './pages/Contacts'
import About from './pages/About'
import Product from './pages/Product'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
        <Navbar/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/contacts' element={<Contacts/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/product' element={<Product/>}/>
        </Routes>
    </div>
  )
}

export default App