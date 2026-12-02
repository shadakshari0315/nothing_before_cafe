
import React from 'react'
import { BrowserRouter, Route, Routes, useLocation, Navigate } from 'react-router-dom'

import Home from './Components/Users/Home'
import Navbar from './Components/Users/Navbar'
import Flavours from './Components/Users/Flavours'
import ViewMore from './Components/Users/ViewMore'
import Cart from './Components/Users/Cart'
import Login from './Components/Users/Login'
import ProtectedRoute from './Components/Users/ProtectedRoute'
import Checkout from './Components/Users/Checkout'
import OrderSuccess from './Components/Users/OrderSuccess'
import MyOrders from './Components/Users/MyOrders'
import TrackOrder from './Components/Users/TrackOrder'

import AdminLogin from './Components/Admin/AdminLogin'
import AdminDashboard from './Components/Admin/AdminDashboard'
import AdminProtectedRoute from './Components/Admin/AdminProtectedRoute'
import AdminLayout from './Components/Admin/AdminLayout'
import ManageIceCream from './Components/Admin/ManageIceCream'
import AddIceCream from './Components/Admin/AddIceCream'
import ManageOrders from './Components/Admin/ManageOrders'
import ViewUsers from './Components/Admin/ViewUsers'

function AppContent() {

  const location = useLocation()

  return (
    <>
      {!location.pathname.startsWith("/admin") && <Navbar />}

      <Routes>

        {/* USER ROUTES */}

        <Route path="/" element={<Home />} />
        <Route path="/flavours" element={<Flavours />} />
        <Route path="/viewmore/:id" element={<ViewMore />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />

        <Route path="/checkout" element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        } />

        <Route path="/order-success" element={
          <ProtectedRoute>
            <OrderSuccess />
          </ProtectedRoute>
        } />

        <Route path="/my-orders" element={
          <ProtectedRoute>
            <MyOrders />
          </ProtectedRoute>
        } />

        <Route path="/track-order/:orderId" element={
          <ProtectedRoute>
            <TrackOrder />
          </ProtectedRoute>
        } />

        {/* ADMIN LOGIN */}

        <Route path="/admin/login" element={<AdminLogin />} />

        {/* PROTECTED ADMIN ROUTES */}

        <Route path="/admin" element={
          <AdminProtectedRoute>
            <AdminLayout />
          </AdminProtectedRoute>
        }>

          {/* DEFAULT ADMIN PAGE */}
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="manage-icecream" element={<ManageIceCream />} />
          <Route path="add-icecream" element={<AddIceCream />} />
          <Route path="manage-orders" element={<ManageOrders />} />
          <Route path="view-users" element={<ViewUsers />} />

        </Route>
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
