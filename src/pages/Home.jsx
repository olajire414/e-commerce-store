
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

  // Fetch all products
  const {
    data: allProductsData,
    isLoading: allProductsLoading,
    error: allProductsError,
  } = useGetProductsQuery();

  // Fetch categories
  const {
    data: categories,
    isLoading: categoriesLoading,
  } = useGetCategoriesQuery();

  // Fetch products by category
  const {
    data: categoryProductsData,
    isLoading: categoryProductsLoading,
  } = useGetProductsByCategoryQuery(selectedCategory, {
    skip: !selectedCategory,
  });

  // Choose products to display
  const products = selectedCategory
    ? categoryProductsData?.products || []
    : allProductsData?.products || [];

  // Search products by title
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Loading state
  if (
    allProductsLoading ||
    categoriesLoading ||
    categoryProductsLoading
  ) {
    return <p className="p-6">Loading products...</p>;
  }

  // Error state
  if (allProductsError) {
    return <p className="p-6">Unable to load products.</p>;
  }

  return (
    <div className="p-6">

      {/* HERO SECTION */}
      <section className="bg-gray-100 rounded-2xl p-8 md:p-12 mb-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* LEFT SIDE */}
          <div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              FIND CLOTHES THAT MATCH YOUR STYLE
            </h1>

            <p className="text-gray-600 mt-6 text-lg">
              Discover products that fit your lifestyle.
              Explore our collection and find something you love.
            </p>

            <button
              onClick={() =>
                document.getElementById('products')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
              className="bg-black text-white px-10 py-4 rounded-full mt-8 hover:bg-gray-800"
            >
              Shop Now
            </button>

            {/* STORE STATISTICS */}
            <div className="grid grid-cols-3 gap-4 mt-10">

              <div>
                <h2 className="text-2xl font-bold">200+</h2>
                <p className="text-sm text-gray-500">Products</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold">50+</h2>
                <p className="text-sm text-gray-500">Brands</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold">100+</h2>
                <p className="text-sm text-gray-500">Customers</p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE: PRODUCT IMAGE */}
          <div className="flex justify-center items-center">

            {allProductsData?.products?.[0] && (
              <img
                src={allProductsData.products[0].thumbnail}
                alt={allProductsData.products[0].title}
                className="w-full max-w-md h-80 object-contain"
              />
            )}

          </div>

        </div>

      </section>

      {/* BRAND STRIP */}
      <section className="bg-black text-white rounded-xl py-8 px-6 mb-12">

        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">

          <h2 className="text-2xl font-extrabold tracking-wider">
            VERSACE
          </h2>

          <h2 className="text-2xl font-bold tracking-wider">
            ZARA
          </h2>

          <h2 className="text-2xl font-extrabold">
            GUCCI
          </h2>

          <h2 className="text-2xl font-bold italic">
            PRADA
          </h2>

          <h2 className="text-2xl font-extrabold tracking-widest">
            CALVIN KLEIN
          </h2>

        </div>

      </section>

      {/* PRODUCTS SECTION */}
      <section id="products">

        {/* SECTION DIVIDER */}
        <div className="border-t border-gray-200 mb-10"></div>

        {/* SECTION HEADING */}
        <div className="flex items-center justify-between mb-8">

          <h2 className="text-3xl md:text-4xl font-extrabold">
            NEW ARRIVALS
          </h2>

          <span className="text-sm text-gray-500">
            Explore our collection
          </span>

        </div>

        {/* SEARCH INPUT */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="border rounded-lg p-3 w-full mb-6"
        />

        {/* CATEGORY BUTTONS */}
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

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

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

      </section>

    </div>
  );
}

export default Home;
