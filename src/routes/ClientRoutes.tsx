import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/client/Home';
import Shop from '../pages/client/Shop';
import ProductDetails from '../pages/client/ProductDetails';
import Cart from '../pages/client/Cart';
import Checkout from '../pages/client/Checkout';
import Login from '../pages/client/Login';
import Wishlist from '../pages/client/Wishlist';
import Profile from '../pages/client/Profile';
import Contact from '../pages/client/Contact';
import About from '../pages/client/About';
import Navbar from '../components/client/Navbar';
import Footer from '../components/client/Footer';

const ClientRoutes: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default ClientRoutes;
