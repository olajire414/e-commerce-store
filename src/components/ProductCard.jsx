
import { useDispatch } from 'react-redux';
import { Link } from 'react-router';
import { addToCart } from '../features/cart/cartSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();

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

      <p className="font-bold mt-2">
        ${product.price}
      </p>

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
