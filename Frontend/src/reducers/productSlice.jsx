 //this is reducer basiclly as Slice and evrything are part of  reducers

import {createSlice} from "@reduxjs/toolkit"
  
const initialState={
   products:[]//data lies within the reducer so this is the data
     
}

 const productSlice=createSlice(
    {
        name:"product",
        initialState,
       
        //because each key in that object is a way to modify the slice’s state, and Redux Toolkit will auto-generate both the reducer logic and the action for you.
        
        reducers:{
            //this is a sync action any data to be entered into the reducer which is (initial state) at this point
            //goes through this load product
            //UI(any change /request from ui)--API(calls changes in ui )--loadproduct{recives action(api recived data)}--->initial state
            //slice cannot call apis directly  
            loadproduct:(state,action)=>{
              state.products=action.payload
            },
        },//actions have to be created inside the reducers theese are not function and actions are always dispatched
        //because both sync ans async are passed to reducers
        
    }
)
//this create slice will give two things ACTION and REDUCER
//the reducer  has to be exported to store

export const{loadproduct}=productSlice.actions;//ACTION

export default productSlice.reducer;//REDUCER


