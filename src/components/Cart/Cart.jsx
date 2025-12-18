// import React from 'react'
// import { useSelector,useDispatch } from 'react-redux'
// import { removeFromCart,clearCart } from '../../redux/cartSlice'




// function Cart() {
// const {cartItems,totalAmount,totalQuantity} =useSelector(state=>state.cart);
// const dispatch =useDispatch();



//   return (
//     <div>
//       <h1>Cart Items:{totalQuantity} </h1>
//       <p>Total:${totalAmount.toFixed(2)}</p>
//       {
//         cartItems.map(item=>(
//             <div key={item.id}>
//                 <p>{item.title} x {item.quantity}</p>
//                 <button onClick={()=>dispatch(removeFromCart(item.id))}>Remove</button>     
//             </div>
//         ))}
//         <button onClick={()=>dispatch(clearCart())}>Clear Cart</button>
//     </div>
//   );
// };

// export default Cart

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../../redux/cartSlice';
import { FaTrash } from 'react-icons/fa';

function Cart() {
  const { cartItems, totalAmount, totalQuantity } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-600 text-lg mt-20">
          <p>Your cart is empty.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-800"
              >
                <div>
                  <h2 className="text-xl font-semibold">{item.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Quantity: {item.quantity}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Price: ${item.price.toFixed(2)}
                  </p>
                  <p className="text-primary font-semibold">
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full"
                  title="Remove Item"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gray-100 dark:bg-gray-900 p-6 rounded-lg shadow-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-4">
              <p className="text-xl font-semibold">
                🧾 Total Items: {totalQuantity} <br />
                💵 Total Amount: <span className="text-green-600">${totalAmount.toFixed(2)}</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 text-black dark:text-white px-4 py-2 rounded-md"
                >
                  Clear Cart
                </button>

                <button className="bg-primary hover:bg-secondary text-white px-6 py-2 rounded-md">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
