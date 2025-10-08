import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { asyncUpdateUser } from '../actions/userActions';
const Cart = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);
  const products = useSelector((state) => state.productReducer.products);

  const IncreaseQuantityHandler = (index, product) => {
    const copyuser = { ...users, cart: [...users.cart] };

    copyuser.cart[index] = {
      product,
      quantity: copyuser.cart[index].quantity + 1
    };

    // now we have to update this in asyncUpdateUser
 dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  const DecreaseQuantityHandler = (index,product) => {
         const copyuser = { ...users, cart: [...users.cart] };
     if(product.cart[index].quantity>0){
    copyuser.cart[index] = {
      ...copyuser.cart[index],
      quantity: copyuser.cart[index].quantity -1}
    }else{
      copyuser.cart.splice(index,1)
      copyuser.cart[index]=[];
    }

    // now we have to update this in asyncUpdateUser
   dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  const cartItems = users.cart.map((c, index) => {
    return (
      <li key={c.product.id}>
        <img
          className='mr-10 w-[10vmax] h-[10vmax] object-cover'
          src={c.product.image}
          alt=""
        />
        <span>{c.product.title}</span>
        <span>{c.product.price}</span>
        <p>
          <button onClick={ ()=>DecreaseQuantityHandler(index, c)}>-</button>
          <span>{c.quantity}</span>
          <button onClick={()=> IncreaseQuantityHandler(index, c)}>+</button>
        </p>
      </li>
    );
  });

  // return section
  // (you had it commented out, so leaving as-is but fixed structure)
  return (
    <ul>{cartItems}</ul>
  )
};

export default Cart;
