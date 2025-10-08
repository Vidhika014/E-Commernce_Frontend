  import axios from '../api/axiosconfig';
import { loaduser } from '../reducers/userSlice';
   

  
  
  export const asyncRegisterUser=(user)=>async(dispatch,getState)=>{
   try{
    const res=await axios.post("/users",user);//pots the data and saves it on db.json
    console.log(res);
   }
   catch(error)
   {
    console.log(error);
   }
  }
  //now for login we ahve to check wehter the person is lying in the data abse or not 
  export const asynLoginUser=(user)=>async(dispatch,getState)=>{
    try{
        //while login this will get data of only the user which are availablw in the backend DB
        const {data}= await axios.get(`/users?email=${user.email}&password=${user.password}`);
        console.log(data[0]);
        localStorage.setItem('user',JSON.stringify(data[0]))//thwn we are storing the data into data[0]
    }catch(error){
        console.log(error);
    }
  }
  //logout
    export const asynLogoutUser=()=>async(dispatch,getState)=>{
    try{
        localStorage.removeItem('user');
        dispatch(removeUser())
    }catch(error){
        console.log(error);
    }
  }
  //current user
   export const asyncCurrentUser=()=>async(dispatch,getState)=>{
    try{
        //this is the pserson that is locked in...this person has to be entered into user SLice
        const user =JSON.parse(localStorage.getItem('user'));//this user has to be put to user SLice
         if(user) dispatch(loaduser(user));
         else console.log('Login to acess the Resources');
    }catch(error){
        console.log(error);
    }
  }
//update user
 export const asyncUpdateUser=(id,user)=>async(dispatch,getState)=>{
    try{
      const {data}=await axios.patch(`/users/${id}`,user);
      console.log(data)
      localStorage.setItem('user',JSON.stringify(data));
      dispatch(asyncCurrentUser());
    }catch(error){
        console.log(error);
    }
  }
//dkete user
export const asyncDeleteUser=(id)=>async(dispatch,getState)=>{
    try{
      const {data}=await axios.delete(`/users/${id}`);
      dispatch(asynLogoutUser)
    }catch(error){
        console.log(error);
    }
  }