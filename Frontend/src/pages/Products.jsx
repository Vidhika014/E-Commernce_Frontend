import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import {asyncUpdateUser} from "../actions/userActions"
const Products = () => {
  const dispatch=useDispatch();
//  data extracted form es6 way 
  const user = useSelector((state) => state.userReducer.users);
const products = useSelector((state) => state.productReducer.products);

 const AddtoCartHandler=(product)=>{
  const copyuser={...user,cart:[...user.cart]};//deep copy is required nt  shallow copy
const x=copyuser.cart.findIndex((c)=>c?.product?.id===product.id);//will get -1  if nothing is present 

  if(x===-1){
    copyuser.cart.push({product,quantity:1});

  }else{
    copyuser.cart[x]={
      product  ,
      quantity:copyuser.cart[x].quantity+1
    }}//now we have to  uodate this is asunc updateuser
  dispatch(asyncUpdateUser(copyuser.id,copyuser))
  console.log(copyuser.cart.length)
 console.log(copyuser)

}


 const renderProduct= products.map((product)=>{
  return <div className='w-[23%] mr-3 mb-3 ' key={product.id}>
    <img className='w-full h-[20vh] object-cover ' src={product.image|| "https://via.placeholder.com/300?text=No+Image"} alt=""/>
    <h1>{product.title}</h1>
   <small>{product.description?.slice(0, 100) ?? "No description"}...</small>
    <div className='mt-3 flex justify-center items-center'><p>{product.price}</p></div>

<button onClick={() => AddtoCartHandler(product)}>Add to Cart</button>  
  <Link to={`/product/${product.id}`}>More Info</Link> 
    
     </div>
 }
)

  return (
    products.length>0?
    (<div className='w-full h-screen overflow-auto flex flex-wrap'>{renderProduct}</div>):'Loading...'
  )
}


export default Products