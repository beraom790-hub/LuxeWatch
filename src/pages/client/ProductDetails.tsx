import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Heart, ChevronRight, Star, Truck, ShieldCheck, RefreshCcw } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import ProductCard from '../../components/client/ProductCard';
import toast from 'react-hot-toast';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { watches, addToCart, addToWishlist, removeFromWishlist, wishlist, user } = useShop();
  
  const watch = watches.find(w => (w._id || w.id) === id);
  const relatedWatches = watches.filter(w => w.category === watch?.category && (w._id || w.id) !== (watch?._id || watch?.id)).slice(0, 4);
  
  const [activeTab, setActiveTab] = useState('description');

  if (!watch) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Watch Not Found</h2>
          <button onClick={() => navigate('/shop')} className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 hover:text-zinc-600 transition-colors">
            Return to Shop
          </button>
        </div>
      </div>
    );
  }

  const isWishlisted = wishlist.some(item => (item._id || item.id) === (watch._id || watch.id));

  const handleWishlist = () => {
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

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please sign in to add to cart');
      navigate('/login');
      return;
    }
    addToCart(watch);
    toast.success(`${watch.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-500 font-medium mb-12">
          <button onClick={() => navigate('/')} className="hover:text-black transition-colors">Home</button>
          <ChevronRight className="w-3 h-3" />
          <button onClick={() => navigate('/shop')} className="hover:text-black transition-colors">Shop</button>
          <ChevronRight className="w-3 h-3" />
          <button onClick={() => navigate(`/shop?category=${watch.category}`)} className="hover:text-black transition-colors">{watch.category}</button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-black">{watch.name}</span>
        </nav>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          {/* Image Gallery */}
          <div className="relative aspect-[4/5] bg-zinc-50 overflow-hidden">
            <motion.img 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              src={watch.image} 
              alt={watch.name} 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            {watch.discount && (
              <div className="absolute top-6 left-6 bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5">
                -{watch.discount}%
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-2">{watch.brand}</h2>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 leading-tight">{watch.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(watch.rating) ? 'text-yellow-400 fill-current' : 'text-zinc-300'}`} />
                  ))}
                </div>
                <span className="text-sm text-zinc-500 font-medium">{watch.rating} ({watch.reviews} reviews)</span>
              </div>

              <div className="flex items-end gap-4 mb-8">
                <span className="text-3xl font-medium text-gray-900">₹{watch.price.toLocaleString()}</span>
                {watch.discount && (
                  <span className="text-lg text-zinc-400 line-through mb-1">
                    ₹{(watch.price * (1 + watch.discount / 100)).toLocaleString()}
                  </span>
                )}
              </div>

              <p className="text-zinc-600 leading-relaxed mb-10">
                {watch.description}
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button 
                  onClick={handleAddToCart}
                  disabled={watch.stock === 0}
                  className={`flex-1 py-4 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-colors ${
                    watch.stock === 0 
                      ? 'bg-zinc-200 text-zinc-500 cursor-not-allowed' 
                      : 'bg-black text-white hover:bg-zinc-800'
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  {watch.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
                <button 
                  onClick={handleWishlist}
                  className={`w-full sm:w-16 h-14 sm:h-auto flex items-center justify-center border border-black transition-colors ${
                    isWishlisted ? 'bg-black text-white' : 'bg-white text-black hover:bg-zinc-100'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-gray-200 pt-8">
                <div className="flex flex-col items-center text-center gap-3">
                  <Truck className="w-6 h-6 text-zinc-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-zinc-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">5-Year Warranty</span>
                </div>
                <div className="flex flex-col items-center text-center gap-3">
                  <RefreshCcw className="w-6 h-6 text-zinc-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">30-Day Returns</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-24">
          <div className="flex border-b border-gray-200 mb-8 overflow-x-auto hide-scrollbar">
            {['description', 'specifications', 'shipping'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-6 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors relative ${
                  activeTab === tab ? 'text-black' : 'text-zinc-400 hover:text-zinc-600'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTab" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" 
                  />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[200px]">
            <AnimatePresence mode="wait">
              {activeTab === 'description' && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="prose prose-zinc max-w-none"
                >
                  <p className="text-zinc-600 leading-relaxed max-w-3xl">
                    {watch.description} This exquisite timepiece represents the pinnacle of watchmaking craftsmanship. 
                    Every component has been meticulously designed and assembled by master horologists to ensure 
                    unparalleled precision and reliability. The elegant design seamlessly transitions from formal 
                    events to everyday wear, making it a versatile addition to any collection.
                  </p>
                </motion.div>
              )}
              {activeTab === 'specifications' && (
                <motion.div
                  key="specifications"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-3xl"
                >
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-zinc-500 font-medium">Case Size</span>
                    <span className="text-gray-900 font-medium">{watch.specs.caseSize}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-zinc-500 font-medium">Movement</span>
                    <span className="text-gray-900 font-medium">{watch.specs.movement}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-zinc-500 font-medium">Water Resistance</span>
                    <span className="text-gray-900 font-medium">{watch.specs.waterResistance}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-zinc-500 font-medium">Material</span>
                    <span className="text-gray-900 font-medium">{watch.specs.material}</span>
                  </div>
                </motion.div>
              )}
              {activeTab === 'shipping' && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="prose prose-zinc max-w-none"
                >
                  <p className="text-zinc-600 leading-relaxed max-w-3xl">
                    We offer complimentary insured shipping on all orders worldwide. 
                    Orders are typically processed within 1-2 business days. 
                    Delivery times vary by location but generally take 3-5 business days for domestic orders 
                    and 5-10 business days for international shipments. All packages require a signature upon delivery.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Related Products */}
        {relatedWatches.length > 0 && (
          <section>
            <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-serif font-bold text-gray-900">You May Also Like</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedWatches.map(relatedWatch => (
                <ProductCard key={relatedWatch._id || relatedWatch.id} watch={relatedWatch} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default ProductDetails;
