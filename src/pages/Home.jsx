
import { useState } from 'react';

import {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
  useSearchProductsQuery,
} from '../services/productApi';

import ProductCard from '../components/ProductCard';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');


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


  const {
    data: searchResults,
    isLoading: searchLoading,
    error: searchError,
  } = useSearchProductsQuery(submittedSearch, {
    skip: !submittedSearch,
  });

  
  const products = submittedSearch
    ? searchResults?.products || []
    : selectedCategory
      ? categoryProductsData?.products || []
      : allProductsData?.products || [];

  
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = () => {
    setSelectedCategory('');
    setSubmittedSearch(searchTerm.trim());
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setSubmittedSearch('');
  };

  if (
    allProductsLoading ||
    categoriesLoading ||
    categoryProductsLoading ||
    (submittedSearch && searchLoading)
  ) {
    return <p className="p-6">Loading products...</p>;
  }

  if (allProductsError) {
    return <p className="p-6">Unable to load products.</p>;
  }

  return (
    <div className="p-6 animate-fade-in-up">

    
      <section className="bg-gray-100 rounded-2xl p-8 md:p-12 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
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
              className="bg-black text-white px-10 py-4 rounded-full mt-8 hover:bg-gray-800 active:scale-95 transition-all duration-200"
            >
              Shop Now
            </button>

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

      
      <section className="bg-black text-white rounded-xl py-8 px-6 mb-12">
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
          <h2 className="text-2xl font-extrabold tracking-wider">VERSACE</h2>
          <h2 className="text-2xl font-bold tracking-wider">ZARA</h2>
          <h2 className="text-2xl font-extrabold">GUCCI</h2>
          <h2 className="text-2xl font-bold italic">PRADA</h2>
          <h2 className="text-2xl font-extrabold tracking-widest">
            CALVIN KLEIN
          </h2>
        </div>
      </section>

    
      <section id="products">
        <div className="border-t border-gray-200 mb-10"></div>

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            NEW ARRIVALS
          </h2>

          <span className="text-sm text-gray-500">
            Explore our collection
          </span>
        </div>

    
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                handleSearch();
              }
            }}
            className="flex-1 border border-gray-300 rounded-full px-5 py-3 outline-none focus:ring-2 focus:ring-black transition-all duration-200"
          />

          <button
            type="button"
            onClick={handleSearch}
            className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-700 active:scale-95 transition-all duration-200"
          >
            Search
          </button>

          {submittedSearch && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="text-gray-600 hover:text-black transition-colors"
            >
              Clear
            </button>
          )}
        </div>

    
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => {
              setSelectedCategory('');
              setSubmittedSearch('');
              setSearchTerm('');
            }}
            className={`px-4 py-2 rounded transition-all duration-200 ${
              selectedCategory === '' && !submittedSearch
                ? 'bg-black text-white'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            All
          </button>

          {categories?.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setSubmittedSearch('');
                setSearchTerm('');
              }}
              className={`px-4 py-2 rounded transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-black text-white'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

    
        {submittedSearch && searchError && (
          <p className="text-red-500 mb-6">
            Unable to search products. Please try again.
          </p>
        )}

  
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="text-gray-500">
              No products found. Try another search.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
