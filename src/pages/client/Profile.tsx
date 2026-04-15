import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { User, Package, Settings, LogOut } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { dummyOrders } from '../../data/dummyData';
import toast from 'react-hot-toast';

const Profile: React.FC = () => {
  const { user, logout } = useShop();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    toast.success('Successfully logged out');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 border-b border-gray-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-serif font-bold text-gray-900">My Account</h1>
            <p className="text-zinc-500 text-sm uppercase tracking-wider mt-2">Welcome back, {user.name}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-zinc-500 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-zinc-50 p-6 sticky top-28 border border-gray-100">
              <nav className="space-y-2">
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${
                    activeTab === 'orders' ? 'bg-black text-white' : 'text-zinc-500 hover:bg-zinc-200 hover:text-black'
                  }`}
                >
                  <Package className="w-4 h-4" /> Order History
                </button>
                <button 
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${
                    activeTab === 'profile' ? 'bg-black text-white' : 'text-zinc-500 hover:bg-zinc-200 hover:text-black'
                  }`}
                >
                  <User className="w-4 h-4" /> Profile Details
                </button>
                <button 
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${
                    activeTab === 'settings' ? 'bg-black text-white' : 'text-zinc-500 hover:bg-zinc-200 hover:text-black'
                  }`}
                >
                  <Settings className="w-4 h-4" /> Settings
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              
              {activeTab === 'orders' && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8">Order History</h2>
                  
                  <div className="space-y-6">
                    {dummyOrders.map((order) => (
                      <div key={order.id} className="border border-gray-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-black transition-colors">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-sm font-bold text-gray-900">{order.id}</span>
                            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                              order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                              order.status === 'Shipped' ? 'bg-purple-100 text-purple-700' :
                              'bg-zinc-100 text-zinc-700'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-500 uppercase tracking-wider">Placed on {order.date}</p>
                        </div>
                        
                        <div className="flex flex-col md:items-end gap-2">
                          <span className="text-lg font-medium text-gray-900">₹{order.total.toLocaleString()}</span>
                          <button className="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5 hover:text-zinc-600 transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8">Profile Details</h2>
                  
                  <form className="space-y-6 max-w-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">First Name</label>
                        <input type="text" defaultValue={user.name.split(' ')[0]} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Last Name</label>
                        <input type="text" defaultValue={user.name.split(' ')[1] || ''} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                      </div>
                      <div className="col-span-1 md:col-span-2">
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Email Address</label>
                        <input type="email" defaultValue={user.email} className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                      </div>
                      <div className="col-span-1 md:col-span-2">
                        <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Phone Number</label>
                        <input type="tel" placeholder="+1 (555) 000-0000" className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                      </div>
                    </div>
                    
                    <button type="button" className="bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors mt-4">
                      Save Changes
                    </button>
                  </form>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8">Account Settings</h2>
                  
                  <div className="space-y-8 max-w-2xl">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">Change Password</h3>
                      <form className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Current Password</label>
                          <input type="password" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">New Password</label>
                          <input type="password" required className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" />
                        </div>
                        <button type="button" className="bg-black text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors mt-2">
                          Update Password
                        </button>
                      </form>
                    </div>
                    
                    <div className="pt-8 border-t border-gray-200">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-4">Email Preferences</h3>
                      <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-4 h-4 text-black focus:ring-black border-gray-300 rounded" />
                          <span className="text-sm text-zinc-600">Receive order updates and shipping notifications</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" defaultChecked className="w-4 h-4 text-black focus:ring-black border-gray-300 rounded" />
                          <span className="text-sm text-zinc-600">Receive exclusive offers and newsletter</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
