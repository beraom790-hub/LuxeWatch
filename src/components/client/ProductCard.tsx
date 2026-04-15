import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { Watch } from '../../data/dummyData';
import { useShop } from '../../context/ShopContext';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

interface ProductCardProps {
  watch: Watch;
}

const ProductCard: React.FC<ProductCardProps> = ({ watch }) => {
  const { addToCart, addToWishlist, removeFromWishlist, wishlist, user } = useShop();
  const navigate = useNavigate();
  
  const isWishlisted = wishlist.some(item => (item._id || item.id) === (watch._id || watch.id));

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to add to wishlist');
      navigate('/login');
      return;
    }
    const watchId = watch._id || watch.id;
    if (isWishlisted) {
      removeFromWishlist(watchId);
      toast.success(`${watch.name} removed from wishlist`);
    } else {
      addToWishlist(watch);
      toast.success(`${watch.name} added to wishlist`);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to add to cart');
      navigate('/login');
      return;
    }
    addToCart(watch);
    toast.success(`${watch.name} added to cart`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col bg-white overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-50 mb-4">
        <Link to={`/product/${watch._id || watch.id}`}>
          <img 
            src={watch.image} 
            alt={watch.name} 
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {watch.discount && (
            <span className="bg-red-600 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1">
              -{watch.discount}%
            </span>
          )}
          {watch.stock < 5 && watch.stock > 0 && (
            <span className="bg-amber-500 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1">
              Low Stock
            </span>
          )}
        </div>

        {/* Hover Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out flex gap-2">
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-black text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
          <button 
            onClick={handleWishlist}
            className={`w-12 h-12 flex items-center justify-center border border-black transition-colors ${isWishlisted ? 'bg-black text-white' : 'bg-white text-black hover:bg-zinc-100'}`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium">{watch.brand}</p>
          <div className="flex items-center gap-1">
            <span className="text-xs font-medium">{watch.rating}</span>
            <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
        </div>
        <Link to={`/product/${watch._id || watch.id}`} className="group-hover:text-zinc-600 transition-colors">
          <h3 className="text-base font-medium text-gray-900 mb-2">{watch.name}</h3>
        </Link>
        <div className="mt-auto flex items-center gap-3">
          <span className="text-sm font-medium text-gray-900">₹{watch.price.toLocaleString()}</span>
          {watch.discount && (
            <span className="text-xs text-zinc-400 line-through">
              ₹{(watch.price * (1 + watch.discount / 100)).toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
