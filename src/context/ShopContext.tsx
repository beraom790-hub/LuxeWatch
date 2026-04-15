import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { Watch, dummyWatches } from '../data/dummyData';

interface CartItem extends Watch {
  quantity: number;
}

interface ShopContextType {
  watches: Watch[];
  setWatches: React.Dispatch<React.SetStateAction<Watch[]>>;
  cart: CartItem[];
  wishlist: Watch[];
  user: any | null;
  isHydrated: boolean;
  addToCart: (watch: Watch) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  addToWishlist: (watch: Watch) => void;
  removeFromWishlist: (id: string) => void;
  login: (userData: any) => void;
  logout: () => void;
  cartTotal: number;
  clearCart: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [watches, setWatches] = useState<Watch[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Watch[]>([]);
  const [user, setUser] = useState<any | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  const readStorageItem = <T,>(key: string, fallback: T): T => {
    const rawValue = localStorage.getItem(key);
    if (!rawValue) return fallback;

    try {
      return JSON.parse(rawValue) as T;
    } catch (error) {
      console.warn(`Invalid JSON found for "${key}". Resetting to default value.`, error);
      localStorage.removeItem(key);
      return fallback;
    }
  };

  // Fetch watches from API
  useEffect(() => {
    const fetchWatches = async () => {
      try {
        const response = await axios.get('/api/watches');
        setWatches(response.data);
      } catch (err) {
        console.error('Error fetching watches:', err);
        // Fallback to dummy data if API fails
        setWatches(dummyWatches);
      }
    };
    fetchWatches();
  }, []);

  // Load from local storage
  useEffect(() => {
    setCart(readStorageItem<CartItem[]>('luxe_cart', []));
    setWishlist(readStorageItem<Watch[]>('luxe_wishlist', []));
    setUser(readStorageItem<any | null>('luxe_user', null));
    setIsHydrated(true);
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('luxe_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('luxe_user');
    }
  }, [user]);

  const addToCart = (watch: Watch) => {
    setCart(prev => {
      const watchId = watch._id || watch.id;
      const existing = prev.find(item => (item._id || item.id) === watchId);
      if (existing) {
        return prev.map(item => (item._id || item.id) === watchId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...watch, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => (item._id || item.id) !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => (item._id || item.id) === id ? { ...item, quantity } : item));
  };

  const addToWishlist = (watch: Watch) => {
    setWishlist(prev => {
      const watchId = watch._id || watch.id;
      if (prev.find(item => (item._id || item.id) === watchId)) return prev;
      return [...prev, watch];
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist(prev => prev.filter(item => (item._id || item.id) !== id));
  };

  const login = (userData: any) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setWishlist([]);
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <ShopContext.Provider value={{
      watches, setWatches, cart, wishlist, user,
      addToCart, removeFromCart, updateQuantity,
      addToWishlist, removeFromWishlist,
      login, logout, cartTotal, clearCart, isHydrated
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
