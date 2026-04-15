import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import ProductCard from '../../components/client/ProductCard';
import toast from 'react-hot-toast';

const Wishlist: React.FC = () => {
  const { wishlist, removeFromWishlist, addToCart, user } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      toast.error('Please sign in to view your wishlist');
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-40 flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md px-4"
        >
          <div className="w-24 h-24 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Your Wishlist is Empty</h2>
          <p className="text-zinc-500 mb-8 leading-relaxed">Save your favorite timepieces here to keep track of them and purchase later.</p>
          <Link 
            to="/shop" 
            className="inline-block bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors"
          >
            Discover Watches
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 border-b border-gray-200 pb-6 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-serif font-bold text-gray-900">Wishlist</h1>
            <p className="text-zinc-500 text-sm uppercase tracking-wider mt-2">
              {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((watch) => (
            <motion.div 
              key={watch._id || watch.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative group"
            >
              <ProductCard watch={watch} />
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  removeFromWishlist(watch._id || watch.id);
                  toast.success(`${watch.name} removed from wishlist`);
                }}
                className="absolute top-4 right-4 w-8 h-8 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-full text-zinc-500 hover:text-red-500 hover:bg-white transition-colors z-10"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Wishlist;
