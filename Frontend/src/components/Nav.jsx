import React from 'react'
import { Navigate, NavLink } from 'react-router-dom'
import Mainroutes from '../routes/Mainroutes'
import { useDispatch, useSelector } from 'react-redux'
import { asynLogoutUser } from '../actions/userActions'
import { useNavigate } from 'react-router-dom'
const Nav = () => {
   const dispatch=useDispatch();
   const  navigate=useNavigate();
   const user= useSelector((state)=>state.useReducer.users);
   
  const LogoutHandler=()=>{
   dispatch( asynLogoutUser());
   navigate('/')
  }
  
  return (
    <nav className=' flex justify-around items-center p-4 text-white '>
         
        <NavLink to='/' >Home</NavLink>
        {/* <NavLink to='/products' >Products</NavLink>
        <NavLink to='/register'>Register </NavLink> */}

        {user?
        (<>
        <NavLink to='/admin/create-product'>Create Product</NavLink>
        <NavLink to='/admin/user-profile'>Settings</NavLink>

        <button onClick={LogoutHandler}>Log Out</button>

        </>):
        
        (<>
        <NavLink to='/login'>Login</NavLink>        
        </>)}

        {/* <NavLink to='/admin/updaet-product/:id'>Create Product </NavLink>
        <NavLink to='/admin/delete-product/:id'>Delete Product </NavLink> */}
 






    </nav>
  )
}

export default Nav