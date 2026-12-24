
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router';
import { useState } from 'react';

import { clearCart } from '../features/cart/cartSlice';

function Checkout() {

  const cartItems = useSelector((state) => state.cart.items);
  
  const dispatch = useDispatch();

  
  const [orderPlaced, setOrderPlaced] = useState(false);

  
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  
  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="p-10 text-center">

        <h1 className="text-3xl font-bold">
          Your cart is empty
        </h1>

        <Link
          to="/"
          className="inline-block bg-black text-white px-8 py-3 rounded-full mt-6"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  
  if (orderPlaced) {
    return (
      <div className="p-10 text-center">

        <div className="text-6xl mb-6">
          ✓
        </div>

        <h1 className="text-3xl font-extrabold text-green-600">
          Order Placed Successfully!
        </h1>

        <p className="mt-4 text-gray-600">
          Thank you for shopping with NOVARA.CO.
        </p>

        <Link
          to="/"
          className="inline-block bg-black text-white px-8 py-3 rounded-full mt-6"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  return (
    <div className="p-6">

      <h1 className="text-3xl font-extrabold mb-8">
        CHECKOUT
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        <form
          onSubmit={(event) => {
            event.preventDefault();

            dispatch(clearCart());

            setOrderPlaced(true);
          }}
          className="border rounded-2xl p-6 space-y-5"
        >

          <h2 className="text-xl font-bold">
            Delivery Information
          </h2>

        
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              required
              placeholder="Enter your full name"
              className="border rounded-lg p-3 w-full"
            />
          </div>

         
          <div>
            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <input
              type="email"
              required
              placeholder="Enter your email"
              className="border rounded-lg p-3 w-full"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <input
              type="tel"
              required
              placeholder="Enter your phone number"
              className="border rounded-lg p-3 w-full"
            />
          </div>

    
          <div>
            <label className="block mb-2 font-medium">
              Delivery Address
            </label>

            <textarea
              required
              placeholder="Enter your delivery address"
              className="border rounded-lg p-3 w-full"
              rows="4"
            />
          </div>

         
          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-full hover:bg-gray-800"
          >
            Place Order
          </button>

        </form>

       
        <div className="border rounded-2xl p-6 h-fit">

          <h2 className="text-xl font-bold mb-6">
            Your Order
          </h2>

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-4 mb-4"
            >

              <span className="text-gray-600">
                {item.title} × {item.quantity}
              </span>

              <span className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </span>

            </div>
          ))}

          <hr className="my-5" />

          <div className="flex justify-between text-xl font-bold">

            <span>Total</span>

            <span>${total.toFixed(2)}</span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;
