import React from 'react'
import Home from './Components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Flavours from './Components/Flavours'
import ViewMore from './Components/ViewMore'
import Cart from './Components/Cart'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flavours" element={<Flavours />} />
        <Route path="/viewmore/:id" element={<ViewMore/>}/>
        <Route path='/cart' element={<Cart/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
