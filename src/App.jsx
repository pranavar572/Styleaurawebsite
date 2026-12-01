import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Category from './pages/Category';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Payment from './pages/Payment';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/payment" element={<Payment />} />
        <Route path="/category/:category" element={<Category />} />
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;