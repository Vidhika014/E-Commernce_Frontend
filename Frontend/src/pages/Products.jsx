import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
const Products = () => {
  const products =useSelector((state)=>state.productReducer.products);
  console.log(products);
 const renderProduct= products.map((product)=>{
  return <div className='w-[23%] mr-3 mb-3 ' key={product.id}>
    <img className='w-full h-[20vh] object-cover ' src={product.image} alt=""/>
    <h1>{product.title}</h1>
   <small>{product.description?.slice(0, 100) ?? "No description"}...</small>
    <div className='mt-3 flex justify-center items-center'><p>{product.price}</p></div>

    <button>Add to Cart</button>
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