// //only api calling will be done
// import axios from "../api/axiosconfig";
// import { loaduser } from "./userSlice";
// //the outer function is called in app.jsx
//  export const  asyncgetusers  =()=>async(dispatch,getState)=>{
//   try{
//     console.log('current state>>>>>>>'+getState());
//     const res= await  axios.get("/users")//this is 
//    dispatch( loaduser(res.data));//linkage of actionand Reducer(slice)
//   }catch(error){
//    console.log( error);
//   }
// }