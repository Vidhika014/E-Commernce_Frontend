import React from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Form } from 'react-router-dom';
import {useForm} from 'react-hook-form';
import { nanoid } from 'nanoid';
import { asyncCreateProduct } from '../../actions/productActions';

const CreateProduct = () => {
  const { register, reset, handleSubmit } = useForm();
    const dispatch =useDispatch();
    const Navigate =useNavigate();
  const CreateProductHandler = (product) => {
    product.id = nanoid();
    console.log(product);
    dispatch(asyncCreateProduct(product))
    Navigate('/products');
   // dispatch(asyncRegisterproduct(product));//this data has to be dispatched not exported in redux
    reset(); // optional: reset form after submit
  };

  return (
    <form onSubmit={handleSubmit(CreateProductHandler)} className="flex flex-col w-[50%]">

      <input
        {...register('image')}
        className="outline-0 border-b p-2 text-2xl"
        type="url"
        placeholder="link"
      />
       <input
        {...register('price')}
        className="outline-0 border-b p-2 text-2xl"
        type="price"
        placeholder="price"
      />
      <textarea
        {...register('description')}
        className="outline-0 border-b p-2 text-2xl"
        
        placeholder="enter the descrition"
      ></textarea>
      
           <input
        {...register('category')}
        className="outline-0 border-b p-2 text-2xl"
        type="text"
        placeholder="category-name"
      />
      <button className=' px-4 py-2 mt-5 mb-5 bg-blue-800 w-[40%]'>Register product</button>
   
    </form>
  );
}

export default CreateProduct