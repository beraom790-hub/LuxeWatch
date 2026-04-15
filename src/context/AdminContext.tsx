import React, { createContext, useContext, useState, useEffect } from 'react';
import { Watch } from '../data/dummyData';
import { useShop } from './ShopContext';
import axios from 'axios';
import toast from 'react-hot-toast';

interface AdminContextType {
  products: Watch[];
  orders: any[];
  users: any[];
  isLoading: boolean;
  addProduct: (product: Omit<Watch, '_id' | 'id'>) => Promise<boolean>;
  updateProduct: (id: string, product: Partial<Watch>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  updateOrderStatus: (id: string, status: string) => Promise<void>;
  fetchAdminData: () => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const normalizeOrders = (input: any): any[] => {
  if (!Array.isArray(input)) return [];

  return input.map((order: any) => ({
    ...order,
    id: order?.id || order?._id || '',
    date: order?.date || order?.createdAt || new Date().toISOString(),
    total: Number(order?.total) || 0,
    status: order?.status || 'Pending',
    customer:
      typeof order?.customer === 'string'
        ? { name: order.customer }
        : order?.customer || { name: 'Unknown' },
  }));
};

const normalizeUsers = (input: any): any[] => (Array.isArray(input) ? input : []);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { watches: products, setWatches: setProducts, user } = useShop();
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAdminData = async () => {
    if (!user || user.role !== 'admin') return;
    
    setIsLoading(true);
    try {
      const headers = { 'user-id': user._id || user.id };
      const [ordersRes, usersRes] = await Promise.all([
        axios.get('/api/orders', { headers }),
        axios.get('/api/users', { headers })
      ]);
      setOrders(normalizeOrders(ordersRes.data));
      setUsers(normalizeUsers(usersRes.data));
    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to fetch admin data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [user]);

  const addProduct = async (product: Omit<Watch, '_id' | 'id'>): Promise<boolean> => {
    if (!user) {
      toast.error('Please login as admin first');
      return false;
    }

    try {
      const res = await axios.post('/api/watches', product, {
        headers: { 'user-id': user._id || user.id }
      });
      setProducts(prev => [...prev, res.data]);
      toast.success('Product added successfully');
      return true;
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || error.message
        : 'Failed to add product';
      toast.error(message);
      return false;
    }
  };

  const updateProduct = async (id: string, updatedFields: Partial<Watch>) => {
    if (!user) return;
    try {
      const res = await axios.put(`/api/watches/${id}`, updatedFields, {
        headers: { 'user-id': user._id || user.id }
      });
      setProducts(prev => prev.map(p => (p._id || p.id) === id ? res.data : p));
      toast.success('Product updated successfully');
    } catch (error) {
      toast.error('Failed to update product');
    }
  };

  const deleteProduct = async (id: string) => {
    if (!user) return;
    try {
      await axios.delete(`/api/watches/${id}`, {
        headers: { 'user-id': user._id || user.id }
      });
      setProducts(prev => prev.filter(p => (p._id || p.id) !== id));
      toast.success('Product deleted successfully');
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const updateOrderStatus = async (id: string, status: string) => {
    if (!user) return;
    try {
      const res = await axios.put(`/api/orders/${id}/status`, { status }, {
        headers: { 'user-id': user._id || user.id }
      });
      setOrders(prev => prev.map(o => (o._id || o.id) === id ? res.data : o));
      toast.success('Order status updated');
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  return (
    <AdminContext.Provider value={{
      products, orders, users, isLoading,
      addProduct, updateProduct, deleteProduct, updateOrderStatus, fetchAdminData
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
