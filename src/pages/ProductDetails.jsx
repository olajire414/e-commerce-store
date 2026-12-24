
import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { useDispatch } from 'react-redux';

import { useGetProductByIdQuery } from '../services/productApi';
import { addToCart } from '../features/cart/cartSlice';

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [quantity, setQuantity] = useState(1);


  const {
    data: product,
    isLoading,
    error,
  } = useGetProductByIdQuery(id);

  if (isLoading) {
    return <p className="p-6">Loading product...</p>;
  }

  if (error || !product) {
    return <p className="p-6">Unable to load product.</p>;
  }

  const discountedPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <div className="p-6">

   
      <Link
        to="/"
        className="text-gray-500 hover:text-black mb-8 inline-block"
      >
        ← Back to products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

     
        <div className="bg-gray-100 rounded-3xl p-8 flex items-center justify-center">

          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-96 object-contain"
          />

        </div>

      
        <div>

          <h1 className="text-3xl md:text-4xl font-extrabold">
            {product.title}
          </h1>

          <p className="mt-4 text-gray-600">
            ⭐ {product.rating} / 5
          </p>

          <p className="text-gray-600 leading-7 mt-5">
            {product.description}
          </p>

       
          <div className="flex items-center gap-4 mt-6">

            <span className="text-3xl font-extrabold">
              ${discountedPrice.toFixed(2)}
            </span>

            <span className="text-gray-400 line-through text-xl">
              ${product.price.toFixed(2)}
            </span>

            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
              -{product.discountPercentage.toFixed(0)}%
            </span>

          </div>

          <hr className="my-8" />

      
          <p className="text-gray-600">
            Category: <span className="font-semibold text-black">
              {product.category}
            </span>
          </p>

          <p className="mt-3 text-gray-600">
            Availability:{' '}
            <span className="font-semibold text-green-600">
              {product.availabilityStatus || 'Available'}
            </span>
          </p>

          <hr className="my-8" />

      
          <p className="font-semibold mb-3">Quantity</p>

          <div className="flex items-center gap-5">

            <div className="flex items-center border rounded-full">

              <button
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                className="px-5 py-3 hover:bg-gray-100 rounded-l-full"
              >
                -
              </button>

              <span className="font-bold px-4">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-5 py-3 hover:bg-gray-100 rounded-r-full"
              >
                +
              </button>

            </div>

          
            <button
              onClick={() =>
                dispatch(
                  addToCart({
                    ...product,
                    price: discountedPrice,
                    originalPrice: product.price,
                    quantity,
                  })
                )
              }
              className="flex-1 bg-black text-white py-3 rounded-full hover:bg-gray-800 transition-colors"
            >
              Add to Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;
