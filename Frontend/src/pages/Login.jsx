import React from 'react';
import { useForm } from 'react-hook-form';
import { nanoid } from 'nanoid';
import {Link, useNavigate} from 'react-router-dom'
import { asynLoginUser } from '../actions/userActions';
import { useDispatch } from 'react-redux';
function Login() {
  const { register, reset, handleSubmit } = useForm();
  const dispatch=useDispatch()
  const navigate=useNavigate();
  const LoginHandler = (user) => {
    dispatch(asynLoginUser(user));
    navigate('/');
    reset(); // optional: reset form after submit
  };

  return (
    <form onSubmit={handleSubmit(LoginHandler)} className="flex flex-col w-[50%]">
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
      <button className=' px-4 py-2 mt-5 mb-5 bg-blue-800 w-[40%]'> Login User</button>
     <p> 
      Don't Have an Account?
      <Link    className='text-blue-400'  to='/register'>Register</Link></p>
    </form>
  );
}

export default Login;
