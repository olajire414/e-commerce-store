import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { useSelector } from 'react-redux';

import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Signup from './pages/Signup';

import ProtectedRoute from './components/ProtectedRoute';

import logo from './assets/novara-logo.png';

function App() {
  const cartItems = useSelector((state) => state.cart.items);
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        
        <Route element={<ProtectedRoute />}>
          <Route
            path="/"
            element={
              <>
                <header className="bg-white border-b shadow-sm">
                  <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
                    <Link to="/">
                      <img
                        src={logo}
                        alt="NOVARA.CO Logo"
                        className="w-28 h-16 object-contain bg-black rounded-lg"
                      />
                    </Link>

                    <div className="flex items-center gap-6">
                      <Link to="/">Home</Link>

                      <Link to="/cart" className="flex items-center gap-2">
                        Cart
                        <span className="bg-black text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                          {cartCount}
                        </span>
                      </Link>
                    </div>
                  </nav>
                </header>

                <main className="max-w-7xl mx-auto">
                  <Home />
                </main>
              </>
            }
          />

          <Route path="/cart" element={<Cart />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;