import React, { useEffect } from 'react'
import axios from './api/axiosconfig';
//import { asyncgetusers } from './store/userActions';
import { useDispatch, useSelector } from 'react-redux';
import Mainroutes from './routes/Mainroutes';
import Nav from './components/Nav';
import { asyncCurrentUser } from './actions/userActions';
import { asyncLoadProduct } from './actions/productActions';
const App = () => {
  // const data=useSelector((state)=>state)
   const dispatch =useDispatch();
  // console.log(data)
  useEffect(()=>{
    dispatch (asyncCurrentUser());//frm this action is create to
    dispatch(asyncLoadProduct())//as soon as we  open the app we should see the products
  },[])
  return (
    <div className='overflow-auto  px-[10%] text-white font-thin w-screen h-screen bg-black'>App 
     <Nav/>
    <Mainroutes/>
    </div>
  )
}

export default App