import { createSlice } from "@reduxjs/toolkit";

const initialState={

}

const cartSlice=createSlice(
    {
        name:'cart',
        initialState,
        reducers:{
            loadcart:(state,action)=>{
                state.carts=action.payload//payload means data

            }
        }//will change the state 
    }
)//create slice has reducer and actions

export default cartSlice.reducer;
export const {loadcart} =cartSlice.actions