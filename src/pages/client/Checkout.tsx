import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, CreditCard, ShieldCheck } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart, user } = useShop();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [country, setCountry] = useState('IN');
  const [paymentMethod, setPaymentMethod] = useState<'credit-card' | 'debit-card' | 'upi' | 'net-banking' | 'wallet'>('credit-card');
  const [upiId, setUpiId] = useState('');
  const [upiProvider, setUpiProvider] = useState<'gpay' | 'phonepe' | 'paytm' | 'amazonpay' | 'bhim'>('gpay');
  const [bank, setBank] = useState('HDFC');

  useEffect(() => {
    if (!user) {
      toast.error('Please sign in to checkout');
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  if (cart.length === 0 && !isSuccess) {
    navigate('/cart');
    return null;
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    try {
      const orderData = {
        customer: user._id || user.id,
        items: cart.map(item => ({
          watch: item._id || item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total: cartTotal,
        country,
        paymentMethod,
        paymentDetails: paymentMethod === 'upi' ? upiId : paymentMethod === 'net-banking' ? bank : undefined,
        paymentProvider: paymentMethod === 'upi' ? upiProvider : undefined
      };

      const response = await axios.post('/api/orders', orderData);
      setOrderId(response.data._id);
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
      toast.success('Order placed successfully!');
    } catch (err: any) {
      setIsProcessing(false);
      toast.error(err.response?.data?.message || 'Failed to place order');
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-40 flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md px-4"
        >
          <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Order Confirmed</h2>
          <p className="text-zinc-500 mb-8 leading-relaxed">Thank you for your purchase. Your order #{orderId} has been received and is being processed.</p>
          <button 
            onClick={() => {
              navigate('/shop');
            }}
            className="inline-block bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 border-b border-gray-200 pb-6">
          <h1 className="text-4xl font-serif font-bold text-gray-900">Checkout</h1>
          <p className="text-zinc-500 text-sm uppercase tracking-wider mt-2">Secure Payment</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Checkout Form */}
          <div className="flex-1">
            <form onSubmit={handleCheckout} className="space-y-12">
              
              {/* Shipping Information */}
              <section>
                <h2 className="text-lg font-serif font-bold text-gray-900 mb-6 uppercase tracking-wider">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Email Address</label>
                    <input type="email" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">First Name</label>
                    <input type="text" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Last Name</label>
                    <input type="text" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Address</label>
                    <input type="text" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">City</label>
                    <input type="text" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Postal Code</label>
                    <input type="text" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Country</label>
                    <select
                      required
                      value={country}
                      onChange={e => setCountry(e.target.value)}
                      className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white"
                    >
                      <option value="IN">India</option>
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="EU">Europe</option>
                      <option value="SG">Singapore</option>
                      <option value="AE">United Arab Emirates</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Payment Information */}
              <section>
                <h2 className="text-lg font-serif font-bold text-gray-900 mb-6 uppercase tracking-wider flex items-center gap-2">
                  Payment Details <ShieldCheck className="w-5 h-5 text-green-600" />
                </h2>
                <div className="bg-zinc-50 p-6 border border-gray-200 mb-6">
                  <div className="grid gap-4 mb-6 border-b border-gray-200 pb-4">
                    {['credit-card', 'debit-card', 'upi', 'net-banking', 'wallet'].map(option => (
                      <label key={option} className="flex items-center gap-3 cursor-pointer text-sm font-bold uppercase tracking-wider">
                        <input
                          type="radio"
                          name="payment"
                          value={option}
                          checked={paymentMethod === option}
                          onChange={() => setPaymentMethod(option as typeof paymentMethod)}
                          className="text-black focus:ring-black"
                        />
                        <span className="flex items-center gap-2">
                          {option === 'credit-card' && <CreditCard className="w-4 h-4" />}
                          {option === 'debit-card' && <CreditCard className="w-4 h-4" />}
                          {option === 'credit-card' ? 'Credit Card' : option === 'debit-card' ? 'Debit Card' : option === 'upi' ? 'UPI / QR Pay' : option === 'net-banking' ? 'Net Banking' : 'Wallet'}
                        </span>
                      </label>
                    ))}
                  </div>

                  {paymentMethod === 'credit-card' || paymentMethod === 'debit-card' ? (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Card Number</label>
                        <input type="text" placeholder="0000 0000 0000 0000" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white" />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Expiration Date</label>
                          <input type="text" placeholder="MM/YY" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Security Code</label>
                          <input type="text" placeholder="CVC" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Name on Card</label>
                        <input type="text" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white" />
                      </div>
                    </div>
                  ) : paymentMethod === 'upi' ? (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">UPI ID</label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={e => setUpiId(e.target.value)}
                          placeholder="yourid@okaxis"
                          required
                          className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {['gpay', 'phonepe', 'paytm', 'amazonpay', 'bhim'].map(provider => {
                          const selected = upiProvider === provider as typeof upiProvider;
                          return (
                            <button
                              key={provider}
                              type="button"
                              onClick={() => setUpiProvider(provider as typeof upiProvider)}
                              className={`rounded-2xl border p-4 text-sm font-medium uppercase tracking-wider transition-colors ${selected ? 'border-black bg-black text-white' : 'border-gray-200 bg-white text-zinc-700 hover:border-black hover:text-black'}`}
                            >
                              {provider.toUpperCase()}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider">Selected provider: {upiProvider.toUpperCase()}</p>
                    </div>
                  ) : paymentMethod === 'net-banking' ? (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Select Bank</label>
                        <select
                          value={bank}
                          onChange={e => setBank(e.target.value)}
                          className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white"
                        >
                          <option value="HDFC">HDFC Bank</option>
                          <option value="SBI">State Bank of India</option>
                          <option value="ICICI">ICICI Bank</option>
                          <option value="AXIS">Axis Bank</option>
                          <option value="KOTAK">Kotak Mahindra Bank</option>
                        </select>
                      </div>
                      <p className="text-sm text-zinc-500">Instant bank transfer with Indian net banking partners.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Wallet Provider</label>
                        <select
                          className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors bg-white"
                        >
                          <option>Paytm Wallet</option>
                          <option>Mobikwik</option>
                          <option>Amazon Pay</option>
                          <option>PhonePe Wallet</option>
                        </select>
                      </div>
                      <p className="text-sm text-zinc-500">Fast checkout using your favorite Indian wallet.</p>
                    </div>
                  )}
                </div>
              </section>

              <button 
                type="submit"
                disabled={isProcessing}
                className={`w-full py-4 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors ${
                  isProcessing ? 'bg-zinc-400 text-white cursor-not-allowed' : 'bg-black text-white hover:bg-zinc-800'
                }`}
              >
                {isProcessing ? 'Processing...' : `Pay ₹${cartTotal.toLocaleString()}`}
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-zinc-50 p-8 sticky top-28 border border-gray-100">
              <h2 className="text-lg font-serif font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4 uppercase tracking-wider">Order Summary</h2>
              
              <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 bg-white flex-shrink-0 border border-gray-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium mb-1">{item.brand}</span>
                      <h4 className="text-sm font-medium text-gray-900 line-clamp-1 mb-1">{item.name}</h4>
                      <div className="flex justify-between items-center mt-auto">
                        <span className="text-xs text-zinc-500">Qty: {item.quantity}</span>
                        <span className="text-sm font-medium text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-6 text-sm border-t border-gray-200 pt-6">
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
                  <span className="font-medium text-gray-900">₹0.00</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex justify-between items-end">
                  <span className="text-base font-bold text-gray-900 uppercase tracking-wider">Total</span>
                  <span className="text-2xl font-medium text-gray-900">₹{cartTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
