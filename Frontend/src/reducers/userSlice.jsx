 //this is reducer basiclly as Slice and evrything are part of  reducers

import {createSlice} from "@reduxjs/toolkit"
  
const initialState={
   users:null//data lies within the reducer so this is the data
     
}

 const userSlice=createSlice(
    {
        name:"user",
        initialState,
       
        //because each key in that object is a way to modify the slice’s state, and Redux Toolkit will auto-generate both the reducer logic and the action for you.
        
        reducers:{
            //this is a sync action any data to be entered into the reducer which is (initial state) at this point
            //goes through this load user
            //UI(any change /request from ui)--API(calls changes in ui )--loadUser{recives action(api recived data)}--->initial state
            //slice cannot call apis directly  
            loaduser:(state,action)=>{
              state.users=action.payload
            },
           removeuser:(state,action)=>{
            state.users=null
           }
            //actions have to be created inside the reducers theese are not function and actions are always dispatched
        //because both sync ans async are passed to reducers
        
    }
}
)
//this create slice will give two things ACTION and REDUCER
//the reducer  has to be exported to store

export const{loaduser}=userSlice.actions;//ACTION

export default userSlice.reducer;//REDUCER


