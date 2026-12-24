
import { configureStore } from '@reduxjs/toolkit';

import cartReducer from '../features/cart/cartSlice';
import { productApi } from '../services/productApi';


const savedCart = localStorage.getItem('cart');

const initialCartItems = savedCart
  ? JSON.parse(savedCart)
  : [];

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [productApi.reducerPath]: productApi.reducer,
  },

  preloadedState: {
    cart: {
      items: initialCartItems,
    },
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});

store.subscribe(() => {
  const cartItems = store.getState().cart.items;

  localStorage.setItem('cart', JSON.stringify(cartItems));
});
