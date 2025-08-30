import { useContext, useState } from 'react'
import './App.css'
import { Routes , Route, Navigate } from 'react-router-dom'
import Home from './components/pages/Home'
import ProductDetails from './components/pages/ProductDetails'
import PageNotFound from './components/pages/PageNotFound'
import User from './components/pages/User'
import Cart from './components/pages/Cart'
import { pageContainer } from './context/PageinationContextProvider'


function App() {
  const {cartItems} = useContext(pageContainer)
  return (
    <>
      <Routes>
        <Route path="/" element={<Home ></Home>}></Route>
        <Route path="/product/:id" element={<ProductDetails></ProductDetails>}></Route>
        <Route path='/home' element={<Navigate to="/"></Navigate>}></Route>
        <Route path='/user' element={<User></User>}></Route>
        <Route path='/cart' element={<Cart cartItems={cartItems} ></Cart>}></Route>
        <Route path="*" element={<PageNotFound></PageNotFound>}></Route>
      </Routes>
    </>
  )
}

export default App
