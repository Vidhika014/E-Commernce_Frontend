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
import PageNotFound from '../pages/PageNotFound'
import AuthWrapper from './AuthWrapper'
import Cart from '../pages/Cart'
const Mainroutes = () => {
const user= useSelector((state)=>state.userReducer.users);
  console.log(user);
  return (
    <Routes>
    <Route path="/"  element={ user? <Products/>:<Home/>} />
       <Route path="/products"  element={<Products/>} />
        <Route path="/login"  element={<Login/>} />
     <Route path="*"  element={<PageNotFound/>} />
       
         <Route path="/admin/create-product" 
         
         element={
        < AuthWrapper>
         <CreateProduct/>
         
         </AuthWrapper>} />
           <Route path="/user-profile/:id"  element={
             < AuthWrapper>
            <UserProfile/>
            </AuthWrapper>} />
       
         <Route path="/product/:id"  
         element={<AuthWrapper>
          <ProductDetails/>
          </AuthWrapper>} />
          
          <Route path="/register" 
           element={<AuthWrapper>
            <Register/>
            </AuthWrapper>} />

      <Route path="/cart" 
           element={<AuthWrapper>
            <Cart/>
            </AuthWrapper>} />
         {/* //UpdateProduct */}




    </Routes>
  )
}

export default Mainroutes