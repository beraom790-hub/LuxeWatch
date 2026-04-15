import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, User, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar: React.FC = () => {
  const { cart, wishlist, user } = useShop();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const categories = ['Luxury', 'Sport', 'Smartwatch', 'Classic', 'Professional'];

  useEffect(() => {
    if (isSearchOpen) {
      // Let the input mount before focusing.
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [isSearchOpen]);

  const submitSearch = () => {
    const q = searchQuery.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setIsSearchOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigate('/')}>
            <span className="font-serif text-2xl font-bold tracking-tighter text-gray-900">LUXE<span className="text-gray-400">WATCH</span></span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={({ isActive }) => `text-sm uppercase tracking-wider transition-colors ${isActive ? 'text-gray-900 font-bold' : 'text-gray-600 hover:text-gray-900 font-medium'}`}>Home</NavLink>
            <NavLink to="/shop" className={({ isActive }) => `text-sm uppercase tracking-wider transition-colors ${isActive ? 'text-gray-900 font-bold' : 'text-gray-600 hover:text-gray-900 font-medium'}`}>Shop</NavLink>
            
            {/* Category Dropdown */}
            <div 
              className="relative group h-20 flex items-center"
              onMouseEnter={() => setIsCategoryOpen(true)}
              onMouseLeave={() => setIsCategoryOpen(false)}
            >
              <button className="flex items-center gap-1 text-gray-600 hover:text-gray-900 font-medium text-sm uppercase tracking-wider transition-colors focus:outline-none">
                Category <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {isCategoryOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-20 left-0 w-48 bg-white border border-gray-100 shadow-xl py-2 z-50"
                  >
                    {categories.map((cat) => (
                      <Link 
                        key={cat}
                        to={`/shop?category=${cat}`} 
                        className="block px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsCategoryOpen(false)}
                      >
                        {cat}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/contact" className={({ isActive }) => `text-sm uppercase tracking-wider transition-colors ${isActive ? 'text-gray-900 font-bold' : 'text-gray-600 hover:text-gray-900 font-medium'}`}>Contact Us</NavLink>
            <NavLink to="/about" className={({ isActive }) => `text-sm uppercase tracking-wider transition-colors ${isActive ? 'text-gray-900 font-bold' : 'text-gray-600 hover:text-gray-900 font-medium'}`}>About Us</NavLink>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="relative">
              {isSearchOpen ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitSearch();
                  }}
                  className="flex items-center"
                >
                  <div className="relative">
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search watches..."
                      className="w-56 bg-zinc-50 border-none px-3 py-2 pl-9 text-sm focus:ring-1 focus:ring-black"
                    />
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" aria-hidden />
                  </div>
                  <button
                    type="submit"
                    className="ml-2 text-gray-600 hover:text-gray-900 transition-colors"
                    aria-label="Search"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="ml-2 text-gray-600 hover:text-gray-900 transition-colors"
                    aria-label="Close search"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  aria-label="Open search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>
            <Link to="/wishlist" className="text-gray-600 hover:text-gray-900 transition-colors relative">
              <Heart className="w-5 h-5" />
              {user && wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="text-gray-600 hover:text-gray-900 transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              {user && cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to={user ? "/profile" : "/login"} className="text-gray-600 hover:text-gray-900 transition-colors">
              <User className="w-5 h-5" />
            </Link>
            {user && user.role === 'admin' && (
              <Link to="/admin" className="text-xs font-bold uppercase tracking-wider bg-black text-white px-3 py-1.5 rounded-sm hover:bg-zinc-800 transition-colors">
                Admin
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 hover:text-gray-900 focus:outline-none">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block px-3 py-3 text-base border-b border-gray-50 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-900 font-medium'}`}>Home</NavLink>
              <NavLink to="/shop" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block px-3 py-3 text-base border-b border-gray-50 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-900 font-medium'}`}>Shop</NavLink>
              
              <div className="px-3 py-3 border-b border-gray-50">
                <span className="block text-base font-medium text-gray-900 mb-2">Categories</span>
                <div className="pl-4 space-y-2">
                  {categories.map((cat) => (
                    <Link 
                      key={cat}
                      to={`/shop?category=${cat}`} 
                      onClick={() => setIsMobileMenuOpen(false)} 
                      className="block text-sm text-gray-600 hover:text-gray-900"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>

              <NavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block px-3 py-3 text-base border-b border-gray-50 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-900 font-medium'}`}>Contact Us</NavLink>
              <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block px-3 py-3 text-base border-b border-gray-50 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-900 font-medium'}`}>About Us</NavLink>

              <NavLink to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block px-3 py-3 text-base border-b border-gray-50 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-900 font-medium'}`}>Wishlist {user && `(${wishlistCount})`}</NavLink>
              <NavLink to="/cart" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block px-3 py-3 text-base border-b border-gray-50 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-900 font-medium'}`}>Cart {user && `(${cartCount})`}</NavLink>
              <NavLink to={user ? "/profile" : "/login"} onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block px-3 py-3 text-base border-b border-gray-50 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-900 font-medium'}`}>Account</NavLink>
              {user && user.role === 'admin' && (
                <NavLink to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-bold text-black">Admin Portal</NavLink>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
