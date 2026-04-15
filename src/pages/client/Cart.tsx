import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import toast from 'react-hot-toast';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, user } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      toast.error('Please sign in to view your cart');
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleRemove = (id: string, name: string) => {
    removeFromCart(id);
    toast.success(`${name} removed from cart`);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-40 flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md px-4"
        >
          <div className="w-24 h-24 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
          <p className="text-zinc-500 mb-8 leading-relaxed">Looks like you haven't added any timepieces to your cart yet. Discover our collection of luxury watches.</p>
          <Link 
            to="/shop" 
            className="inline-block bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors"
          >
            Explore Collection
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 border-b border-gray-200 pb-6">
          <h1 className="text-4xl font-serif font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-zinc-500 text-sm uppercase tracking-wider mt-2">
            {cart.reduce((acc, item) => acc + item.quantity, 0)} Items
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Cart Items */}
          <div className="flex-1">
            <div className="hidden md:grid grid-cols-12 gap-4 text-xs font-bold uppercase tracking-widest text-zinc-400 border-b border-gray-100 pb-4 mb-6">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <div className="space-y-8">
              <AnimatePresence mode="popLayout">
                {cart.map((item) => (
                  <motion.div 
                    key={item._id || item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-gray-100 pb-8"
                  >
                    <div className="col-span-1 md:col-span-6 flex gap-6">
                      <div className="w-24 h-32 bg-zinc-50 flex-shrink-0 overflow-hidden">
                        <Link to={`/product/${item._id || item.id}`}>
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                        </Link>
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="text-xs uppercase tracking-wider text-zinc-500 font-medium mb-1">{item.brand}</span>
                        <Link to={`/product/${item._id || item.id}`} className="text-lg font-medium text-gray-900 hover:text-zinc-600 transition-colors mb-2">
                          {item.name}
                        </Link>
                        <button 
                          onClick={() => handleRemove(item._id || item.id, item.name)}
                          className="text-xs text-zinc-400 hover:text-red-500 transition-colors flex items-center gap-1 w-fit mt-auto"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>

                    <div className="col-span-1 md:col-span-2 text-left md:text-center">
                      <span className="md:hidden text-xs uppercase tracking-wider text-zinc-400 mr-2">Price:</span>
                      <span className="text-sm font-medium text-gray-900">₹{item.price.toLocaleString()}</span>
                    </div>

                    <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center">
                      <div className="flex items-center border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(item._id || item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:bg-zinc-50 hover:text-black transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item._id || item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:bg-zinc-50 hover:text-black transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="col-span-1 md:col-span-2 text-left md:text-right">
                      <span className="md:hidden text-xs uppercase tracking-wider text-zinc-400 mr-2">Total:</span>
                      <span className="text-base font-medium text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-zinc-50 p-8 sticky top-28">
              <h2 className="text-lg font-serif font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Subtotal</span>
                  <span className="font-medium text-gray-900">₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Shipping</span>
                  <span className="font-medium text-gray-900">Complimentary</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Taxes</span>
                  <span className="font-medium text-gray-900">Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-base font-bold text-gray-900 uppercase tracking-wider">Estimated Total</span>
                  <span className="text-2xl font-medium text-gray-900">₹{cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-6 text-center">
                <Link to="/shop" className="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-black border-b border-transparent hover:border-black pb-1 transition-all">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
