
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { useSelector } from 'react-redux';

import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import novaraLogo from './assets/novara-model.png';


function App() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

  
      <header className="bg-white border-b shadow-sm">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

 
          <Link to="/" className="inline-flex items-center">
  <img
    src={novaraLogo}
    alt="NOVARA.CO"
    className="w-28 h-16 object-contain bg-black rounded-lg"
  />
</Link>

          <div className="flex items-center gap-6">

            <Link
              to="/"
              className="text-gray-700 hover:text-black font-medium"
            >
              Home
            </Link>

            <Link
              to="/cart"
              className="flex items-center gap-2 text-gray-700 hover:text-black font-medium"
            >
              <span>Cart</span>

              <span className="bg-black text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                {cartCount}
              </span>
            </Link>

          </div>

        </nav>
      </header>

   
      <main className="max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>

    </BrowserRouter>
  );
}

export default App;
