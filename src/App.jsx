import React from 'react'
import Home from './Components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Flavours from './Components/Flavours'
import ViewMore from './Components/ViewMore'
import Cart from './Components/Cart'
import Login from './Components/Login'
import ProtectedRoute from './Components/ProtectedRoute'
import Checkout from './Components/Checkout'
import OrderSuccess from './Components/OrderSuccess'
import MyOrders from './Components/MyOrders'
import TrackOrder from './Components/TrackOrder'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flavours" element={<Flavours />} />
        <Route path="/viewmore/:id" element={<ViewMore />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route
          path='/checkout'
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-success"
          element={
            <ProtectedRoute>
              <OrderSuccess/> 
            </ProtectedRoute>
          }
        />
        <Route
        path='/my-orders'
        element={
          <ProtectedRoute>
            <MyOrders/>
          </ProtectedRoute>
        }
        />
        <Route
        path="/track-order/:orderId"
        element={
           <ProtectedRoute>
            <TrackOrder/>
        </ProtectedRoute>
        }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
