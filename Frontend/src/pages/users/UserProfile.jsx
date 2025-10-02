     import React from 'react'
     
     const UserProfile = () => {
       return (
         <div>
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
           <button className=' px-4 py-2 mt-5 mb-5 bg-red-800 w-[40%]' onClick={()=>DeleteHandler}>Delete</button>

    </form>
          
          </div>
       )
     }
     
     export default UserProfile     