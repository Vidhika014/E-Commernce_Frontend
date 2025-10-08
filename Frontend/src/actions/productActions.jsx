  import axios from '../api/axiosconfig';
import { loadproduct } from '../reducers/productSlice';
   
  export const asyncLoadProduct=()=>async(dispatch,getState)=>{

 try{

     const {data} =await axios.get('/products')
    dispatch(loadproduct(data))//reducer Product Slice
}
   catch(error)
   {
    console.log(error);
   }

  }
  export const asyncCreateProduct=(product)=>async(dispatch,getState)=>{
   try{
    const {data}=await axios.post("/products",product);//pots the data and saves it on db.json
    dispatch(asyncLoadProduct());
   }
   catch(error)
   {
    console.log(error);
   }
  }
 export const asyncUpdateProduct=(id,product)=>async(dispatch,getState)=>{
   try{
    const {data}=await axios.patch(`/products/${id}`, product);//pots the data and saves it on db.json
    dispatch(asyncLoadProduct());
   }
   catch(error)
   {
    console.log(error);
   }
  }
 export const asyncDeleteProduct=(id)=>async(dispatch,getState)=>{
   try{
    await axios.delete(`/products/${id}`); // ✅ just the URL
    dispatch(asyncLoadProduct());// reload product list after deletion
   }
   catch(error)
   {
    console.log(error);
   }
  }
 
  
