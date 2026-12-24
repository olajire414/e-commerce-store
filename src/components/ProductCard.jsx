
import { useDispatch } from 'react-redux';
import { Link } from 'react-router';

import { addToCart } from '../features/cart/cartSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();


  const discountedPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <div className="group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl rounded-2xl p-2"> 

   
      <div className="relative bg-gray-100 rounded-2xl p-4 overflow-hidden">

        <Link to={`/products/${product.id}`}>

          <img
            src={product.thumbnail}
            alt={product.title}
           className="w-full h-56 object-contain transition-transform duration-500 ease-in-out group-hover:scale-110"
          />

        </Link>


        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          -{product.discountPercentage.toFixed(0)}%
        </span>

      </div>

    
      <div className="mt-4">

        <Link to={`/products/${product.id}`}>

          <h2 className="font-bold text-base line-clamp-2 hover:underline">
            {product.title}
          </h2>

        </Link>


        <p className="text-sm text-gray-500 mt-2">
          ⭐ {product.rating} / 5
        </p>

     
        <div className="flex items-center gap-3 mt-3">

          <span className="font-extrabold text-lg">
            ${discountedPrice.toFixed(2)}
          </span>

          <span className="text-gray-400 line-through text-sm">
            ${product.price.toFixed(2)}
          </span>

        </div>

       
        <button
          onClick={() =>
            dispatch(
              addToCart({
                ...product,
                price: discountedPrice,
                originalPrice: product.price,
              })
            )
          }
          className="w-full bg-black text-white py-3 rounded-full mt-4
hover:bg-gray-700 hover:scale-105
active:scale-95
transition-all duration-300 ease-in-out
focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500"
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;
