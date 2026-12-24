
import { useState } from 'react';

import {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
} from '../services/productApi';

import ProductCard from '../components/ProductCard';

function Home() {
  
  const [searchTerm, setSearchTerm] = useState('');

  
  const [selectedCategory, setSelectedCategory] = useState('');

  
  const {
    data: allProductsData,
    isLoading: allProductsLoading,
    error: allProductsError,
  } = useGetProductsQuery();

  
  const {
    data: categories,
    isLoading: categoriesLoading,
  } = useGetCategoriesQuery();


  const {
    data: categoryProductsData,
    isLoading: categoryProductsLoading,
  } = useGetProductsByCategoryQuery(selectedCategory, {
    skip: !selectedCategory,
  });

  const products = selectedCategory
    ? categoryProductsData?.products || []
    : allProductsData?.products || [];

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (
    allProductsLoading ||
    categoriesLoading ||
    categoryProductsLoading
  ) {
    return <p className="p-6">Loading products...</p>;
  }

  if (allProductsError) {
    return <p className="p-6">Unable to load products.</p>;
  }

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Our Products
      </h1>

      
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="border rounded-lg p-3 w-full mb-6"
      />

    
      <div className="flex flex-wrap gap-3 mb-6">

        <button
          onClick={() => setSelectedCategory('')}
          className={`px-4 py-2 rounded ${
            selectedCategory === ''
              ? 'bg-black text-white'
              : 'bg-gray-200'
          }`}
        >
          All
        </button>

        {categories?.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded ${
              selectedCategory === category
                ? 'bg-black text-white'
                : 'bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}

      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}

      </div>

    </div>
  );
}

export default Home;
