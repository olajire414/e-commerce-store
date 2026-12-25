
import { configureStore } from '@reduxjs/toolkit';

import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';
import { productApi } from '../services/productApi';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,

    [productApi.reducerPath]: productApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});
