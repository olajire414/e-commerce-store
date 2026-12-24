
import { useSelector, useDispatch } from 'react-redux';

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../features/cart/cartSlice';

function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        <p className="mt-4">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border rounded-lg p-4"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-24 h-24 object-contain"
            />

            <div className="flex-1">
              <h2 className="font-semibold">{item.title}</h2>
              <p>${item.price}</p>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="border px-3 py-1 rounded"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="border px-3 py-1 rounded"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-8">
        Total: ${total.toFixed(2)}
      </h2>
    </div>
  );
}

export default Cart;
