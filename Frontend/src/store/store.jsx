import { configureStore } from '@reduxjs/toolkit'
import { useReducer } from 'react'
import userSlice from '../reducers/userSlice'
import productSlice from '../reducers/productSlice'
import cartSlice from '../reducers/cartSlice'

//we configure store using configure store from redux toolkit 
export const store = configureStore({
  reducer: {
    //slices 
    userReducer:userSlice,//reducer exported from userSlice is linked with store
    productReducer:productSlice,
    cartReducer:cartSlice
  },
})
//all slice data  come to store 
