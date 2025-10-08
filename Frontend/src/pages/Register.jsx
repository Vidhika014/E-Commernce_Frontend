import React from 'react';
import { useForm } from 'react-hook-form';
import { nanoid } from 'nanoid';
import {Link, useNavigate} from 'react-router-dom'
import { asyncRegisterUser } from '../actions/userActions';
import {useDispatch} from "react-redux";
function Register() {
  const { register, reset, handleSubmit } = useForm();
    const dispatch =useDispatch();
    const Navigate =useNavigate();
  const RegisterHandler = (user) => {
    user.id = nanoid();
    console.log(user);
    user.isAdmin=false;
    user.cart=[];
    dispatch(asyncRegisterUser(user));//this data has to be dispatched not exported in redux
    Navigate('/login');
    reset(); // optional: reset form after submit
  };

  return (
    <form onSubmit={handleSubmit(RegisterHandler)} className="flex flex-col w-[50%]">
      <input
        {...register('username')}
        className="outline-0 border-b p-2 text-2xl"
        type="text"
        placeholder="Username"
      />
       <input
        {...register('email')}
        className="outline-0 border-b p-2 text-2xl"
        type="email"
        placeholder="Email"
      />
      <input
        {...register('password')}
        className="outline-0 border-b p-2 text-2xl"
        type="password"
        placeholder="****"
      />
      <button className=' px-4 py-2 mt-5 mb-5 bg-blue-800 w-[40%]'>Register User</button>
     <p> 
      Already Have an Account?
      <Link    className='text-blue-400'  to='/register'>Login</Link></p>
    </form>
  );
}

export default Register;
