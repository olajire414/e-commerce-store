
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router';

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../features/cart/cartSlice';

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-3xl font-extrabold">YOUR CART</h1>

        <p className="text-gray-500 mt-6">
          Your cart is currently empty.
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
      <h1 className="text-3xl md:text-4xl font-extrabold mb-8">
        YOUR CART
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 border rounded-2xl p-6">
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-5 border-b pb-6"
              >
                <div className="bg-gray-100 rounded-xl p-3">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full sm:w-32 h-32 object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h2 className="font-bold text-lg">{item.title}</h2>

                  <p className="text-gray-500 text-sm mt-2">
                    Quantity: {item.quantity}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <span className="font-bold text-xl">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    <span className="text-gray-400 line-through text-sm">
                      ${(
                        (item.originalPrice ?? item.price) * item.quantity
                      ).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border rounded-full">
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        className="px-4 py-2 rounded-l-full hover:bg-gray-200 active:scale-90 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      >
                        -
                      </button>

                      <span className="font-semibold px-3">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))}
                       className="px-4 py-2 rounded-r-full hover:bg-gray-200 active:scale-90 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                     className="text-red-600 text-sm hover:text-red-800 hover:scale-105 active:scale-95 transition-all duration-200">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>

          <div className="flex justify-between mb-4 text-gray-600">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span className="text-gray-600">Delivery</span>
            <span className="text-green-600">Free o</span>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className="block text-center w-full bg-black text-white py-4 rounded-full mt-8 hover:bg-gray-800"
          >
            Go to Checkout →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
