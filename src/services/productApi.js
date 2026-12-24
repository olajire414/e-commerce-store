
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
  reducerPath: 'productApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com/',
  }),

  endpoints: (builder) => ({

  
    getProducts: builder.query({
      query: () => 'products',
    }),

    
    getProductById: builder.query({
      query: (id) => `products/${id}`,
    }),

    
    getCategories: builder.query({
      query: () => 'products/category-list',
    }),

    
    getProductsByCategory: builder.query({
      query: (category) => `products/category/${category}`,
    }),

  }),
  
});


export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
} = productApi;
