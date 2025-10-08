import React from 'react'
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { asyncDeleteUser, asyncUpdateUser } from '../../actions/userActions';
     const UserProfile = () => {
    const {id} =useParams();

       console.log("Param id:", id);

  // const
  // {usersReducer:{userss},
  
  //  userReducer:{users}} = useSelector((state) => state);
const users = useSelector((state) => state.useReducer?.users);
const LogutUserHandler=()=>{
  console.log(user)
}


const DeleteHandler=()=>{
  dispatch(asyncDeleteUser(users.id));
  Navigate('/login')
}
  const { register, reset, handleSubmit } = useForm({
//2 way binding
    defaultValues:{
      username:users?.username,
       email:users?.email,
      password:users?.password
    }}
  );
    const dispatch =useDispatch();
    const Navigate =useNavigate();
  const UpdateusersHandler = (users) => {
    console.log(users);
    dispatch(asyncUpdateUser(users.id,users))
    Navigate('/users');}
   // dispatch(asyncRegisterusers(users));//this data has to be dispatched not exported in redux
   
  
  return  users?(
    <div>
           <form onSubmit={handleSubmit(UpdateusersHandler)} className="flex flex-col w-[50%]">

      <input
        {...register('username')}
        className="outline-0 border-b p-2 text-2xl"
        type="url"
        placeholder="link"
      />
       <input
        {...register('email')}
        className="outline-0 border-b p-2 text-2xl"
        type="email"
        placeholder="EMAIL"
        />
 
      
           <input
        {...register('password')}
        className="outline-0 border-b p-2 text-2xl"
        type="password"
        placeholder="*****"
      />
      <button className=' px-4 py-2 mt-5 mb-5 bg-blue-800 w-[40%]'>Update users</button>
           <button className=' px-4 py-2 mt-5 mb-5 bg-red-800 w-[40%]' onClick={DeleteHandler}>Delete</button>

    </form>
      </div>
   
  ):"loading.......";
};

     
     export default UserProfile     