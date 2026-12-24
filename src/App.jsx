
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { useSelector } from 'react-redux';

import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';

function App() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <nav className="flex justify-between items-center p-6 bg-black text-white">

        <Link to="/" className="font-bold text-xl">
          My Store
        </Link>

        <Link to="/cart" className="hover:text-gray-300">
          Shopping Cart ({cartCount})
        </Link>

      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
