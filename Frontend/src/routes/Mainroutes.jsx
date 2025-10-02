import React from 'react'
import { Routes ,Route} from 'react-router-dom'
import Home from  '../pages/Home'
import Products from '../pages/Products'
import Login from '../pages/Login'
import Register from '../pages/Register'
import CreateProduct from '../pages/admin/CreateProduct'
import ProductDetails from '../pages/admin/ProductDetails'
import UserProfile from '../pages/users/UserProfile'
import { useSelector } from 'react-redux'
const Mainroutes = () => {
const user= useSelector((state)=>state.useReducer.users);
  console.log(user);
  return (
    <Routes>
    <Route path="/"  element={ user? <Products/>:<Home/>} />
       <Route path="/products"  element={<Products/>} />
        <Route path="/login"  element={<Login/>} />
         <Route path="/admin/create-product"  element={<CreateProduct/>} />
           <Route path="/user-profile"  element={<UserProfile/>} />
       
         <Route path="/product/:id"  element={<ProductDetails/>} />
          <Route path="/register"  element={<Register/>} />
         
         {/* //UpdateProduct */}




    </Routes>
  )
}

export default Mainroutes