
import { useDispatch } from 'react-redux';
import { Link } from 'react-router';
import { addToCart } from '../features/cart/cartSlice';

function ProductCard({ product }) {

  const dispatch = useDispatch();

  const discountedPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <div className="border rounded-lg p-4 shadow-sm">


      <Link to={`/products/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-40 object-contain"
        />

        <h2 className="font-semibold mt-3">
          {product.title}
        </h2>
      </Link>

    
      <p className="text-sm text-gray-500 mt-1">
        ⭐ {product.rating} / 5
      </p>


      <p className="text-sm text-green-600 mt-1">
        {product.discountPercentage}% OFF
      </p>

      <div className="flex items-center gap-3 mt-2">
        <span className="font-bold text-lg">
          ${discountedPrice.toFixed(2)}
        </span>

        <span className="text-gray-500 line-through text-sm">
          ${product.price}
        </span>
      </div>


      <button
        onClick={() => dispatch(addToCart(product))}
        className="bg-black text-white px-4 py-2 rounded mt-3 w-full"
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
