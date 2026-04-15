import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useShop } from '../../context/ShopContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { login } = useShop();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? '/api/users/login' : '/api/users/register';
      const response = await axios.post(endpoint, formData);
      login(response.data);
      toast.success(isLogin ? 'Successfully logged in!' : 'Account created successfully!');
      
      if (response.data.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'An error occurred');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-zinc-500 text-sm uppercase tracking-wider">
            {isLogin ? 'Sign in to access your account' : 'Join LuxeWatch today'}
          </p>
        </div>

        <div className="bg-zinc-50 p-8 border border-gray-100">
          
          <div className="flex mb-8 border-b border-gray-200">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 pb-4 text-sm font-bold uppercase tracking-wider transition-colors relative ${
                isLogin ? 'text-black' : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              Sign In
              {isLogin && <motion.div layoutId="authTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />}
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 pb-4 text-sm font-bold uppercase tracking-wider transition-colors relative ${
                !isLogin ? 'text-black' : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              Register
              {!isLogin && <motion.div layoutId="authTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />}
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {!isLogin && (
                <div>
                  <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    className="w-full border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" 
                  />
                </div>
              )}
              
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  className="w-full border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" 
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider">Password</label>
                  {isLogin && (
                    <a href="#" className="text-xs font-medium text-zinc-400 hover:text-black transition-colors">Forgot Password?</a>
                  )}
                </div>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required 
                  className="w-full border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors" 
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors mt-8"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </motion.form>
          </AnimatePresence>
          
        </div>
      </div>
    </div>
  );
};

export default Login;
