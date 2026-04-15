import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="font-serif text-2xl font-bold tracking-tighter text-white mb-6 block">
              LUXE<span className="text-zinc-500">WATCH</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Discover our curated collection of luxury timepieces. Precision, elegance, and timeless design.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-6">Shop</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/shop?category=Luxury" className="hover:text-white transition-colors">Luxury</Link></li>
              <li><Link to="/shop?category=Sport" className="hover:text-white transition-colors">Sport</Link></li>
              <li><Link to="/shop?category=Smartwatch" className="hover:text-white transition-colors">Smartwatch</Link></li>
              <li><Link to="/shop?category=Classic" className="hover:text-white transition-colors">Classic</Link></li>
              <li><Link to="/shop?category=Professional" className="hover:text-white transition-colors">Professional</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-6">Support</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/warranty" className="hover:text-white transition-colors">Warranty</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium uppercase tracking-wider text-sm mb-6">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-zinc-900 text-white px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-zinc-500 text-sm"
              />
              <button 
                type="submit" 
                className="bg-white text-black px-4 py-2 text-sm font-medium uppercase tracking-wider hover:bg-zinc-200 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} LuxeWatch. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
