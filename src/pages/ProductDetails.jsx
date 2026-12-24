
import { useState } from 'react';
import { useParams } from 'react-router';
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

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-10">

      <div>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-96 object-contain"
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold">
          {product.title}
        </h1>

        <p className="text-gray-500 mt-3">
          {product.description}
        </p>

        <p className="text-2xl font-bold mt-5">
          ${product.price}
        </p>

        <p className="mt-3">
          Rating: {product.rating} / 5
        </p>

        <div className="flex items-center gap-4 mt-6">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="border px-4 py-2 rounded"
          >
            -
          </button>

          <span className="font-bold">{quantity}</span>

          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="border px-4 py-2 rounded"
          >
            +
          </button>
        </div>

        <button
          onClick={() => dispatch(addToCart({
            ...product,
            quantity,
          }))}
          className="bg-black text-white px-6 py-3 rounded mt-6"
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductDetails;
