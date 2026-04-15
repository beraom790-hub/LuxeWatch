import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Eye, MoreVertical } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import toast from 'react-hot-toast';

const Orders: React.FC = () => {
  const { orders, updateOrderStatus, isLoading } = useAdmin();
  const [search, setSearch] = useState('');

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto mb-2"></div>
          <p className="text-sm text-zinc-500">Loading orders...</p>
        </div>
      </div>
    );
  }

  const handleStatusChange = (id: string, status: string) => {
    updateOrderStatus(id, status);
    toast.success(`Order status updated to ${status}`);
  };

  const filteredOrders = orders.filter(o => 
    (o._id || o.id).toLowerCase().includes(search.toLowerCase()) || 
    (o.customer?.name || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Orders Management</h2>
          <p className="text-sm text-zinc-500 mt-1">View and manage customer orders.</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search orders..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow"
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black bg-white w-full sm:w-auto">
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 font-medium border-b border-gray-200">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order._id || order.id} className="hover:bg-zinc-50 transition-colors group">
                  <td className="p-4 font-medium text-gray-900">{order._id || order.id}</td>
                  <td className="p-4 text-zinc-600">{order.customer?.name || 'Unknown'}</td>
                  <td className="p-4 text-zinc-600">{new Date(order.date).toLocaleDateString()}</td>
                  <td className="p-4 font-medium text-gray-900">₹{order.total.toLocaleString()}</td>
                  <td className="p-4">
                    <select 
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id || order.id, e.target.value)}
                      className={`text-xs font-medium rounded-full px-2.5 py-1 border-none focus:ring-0 cursor-pointer ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'Shipped' ? 'bg-purple-100 text-purple-800' :
                        'bg-zinc-100 text-zinc-800'
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => toast.success(`Viewing order details for: ${order._id || order.id}`)}
                        className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => toast.success(`More options for order: ${order._id || order.id}`)}
                        className="p-2 text-zinc-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-zinc-500">
            Showing <span className="font-medium text-gray-900">1</span> to <span className="font-medium text-gray-900">{filteredOrders.length}</span> of <span className="font-medium text-gray-900">{filteredOrders.length}</span> results
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-200 rounded-md text-sm font-medium text-zinc-500 hover:bg-zinc-50 disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 border border-gray-200 rounded-md text-sm font-medium text-zinc-500 hover:bg-zinc-50 disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </motion.div>

    </div>
  );
};

export default Orders;
