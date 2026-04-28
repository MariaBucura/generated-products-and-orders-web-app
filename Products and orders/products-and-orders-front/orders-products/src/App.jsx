import { useState } from 'react'
import reactLogo from './assets/react.svg'
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import viteLogo from '/vite.svg'
import Home from './pages/Home.jsx'
import './App.css'
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Account from './pages/Account.jsx';
import AccountSettings from './pages/AccountSettings.jsx';
import ChangePassword from './pages/ChangePassword.jsx';
import DeleteAccount from './pages/DeleteAccount.jsx';
import AddProduct from './pages/AddProduct.jsx';
import Product from './pages/Product.jsx';
import Orders from './pages/Orders.jsx';
import ShoppingCart from './pages/ShoppingCart.jsx';
import OrderSuccessful from './pages/OrderSuccessful.jsx';
import Products from './pages/Products.jsx';
import DiscountPage from './pages/DiscountPage.jsx';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/account' element={<Account />} />
        <Route path='/settings' element={<AccountSettings />} />
        <Route path='/password' element={<ChangePassword />} />
        <Route path='/deleteaccount' element={<DeleteAccount />} />
        <Route path='/addproduct' element={<AddProduct />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/cart' element={<ShoppingCart />} />
        <Route path='/success' element={<OrderSuccessful />} />
        <Route path='/products' element={<Products />} />
        <Route path='/discount' element={<DiscountPage />} />
      </Routes>
    </Router>
  )
}
export default App
