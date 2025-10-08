import React, { use } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { asyncUpdateProduct } from '../../actions/productActions';
import { asyncDeleteProduct } from '../../actions/productActions';
const ProductDetails = () => {
  const {id} =useParams();
   console.log("Param id:", id);

  // const
  // {productReducer:{products},
  
  //  userReducer:{users}} = useSelector((state) => state);
  const products = useSelector((state) => state.productReducer?.products);
const users = useSelector((state) => state.userReducer?.users);

  console.log("Products:", products);

  const product = products?.find((p) => String(p.id) === String(id));
  console.log("Found product:", product,users);


const DeleteHandler = () => {
  if (window.confirm("Are you sure you want to delete this product?")) {
    dispatch(asyncDeleteProduct(id)); // ✅ this will now send DELETE /products/:id
    Navigate('/products');            // ✅ redirects after success
  }
};
  const { register, reset, handleSubmit } = useForm({

    defaultValues:{
      image:product?.image,
       title:product?.title,
      price:product?.price,
      category:product?.category,
       description:product?.description

     

    }}
  );
    const dispatch =useDispatch();
    const Navigate =useNavigate();
  const UpdateProductHandler = (product) => {
    console.log(product);
    dispatch(asyncUpdateProduct(id,product))
    Navigate('/products');}
   // dispatch(asyncRegisterproduct(product));//this data has to be dispatched not exported in redux
   
  
  if (!product) {
    return <h2 className="text-center text-red-500">Product not found or loading...</h2>;
  }
  
  return (
    <div className='overflow-auto h-screen w-screen'>
    <div className="w-full h-full flex">
      <img
        className="w-1/2 h-1/2 object-cover"
        src={product.image|| "https://via.placeholder.com/300?text=No+Image"}
        alt={product.title}
      />
      <div className="w-1/2 h-1/2 p-4">
        <h1 className="font-thin mb-10 text-5xl">{product.title}</h1>
        <h2 className="mb-5 text-2xl">${product.price}</h2>
        <p>{product.description}</p>
      </div>
    </div>
 
      <div>
        {users&& users?.isAdmin  &&(
        <form onSubmit={handleSubmit(UpdateProductHandler)} className="flex flex-col w-[50%]">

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
      <button className=' px-4 py-2 mt-5 mb-5 bg-blue-800 w-[40%]'>Update Product</button>
           <button className=' px-4 py-2 mt-5 mb-5 bg-red-800 w-[40%]' onClick={DeleteHandler}>Delete</button>

    </form>)}
      </div>
    </div>
  );
};

export default ProductDetails;
