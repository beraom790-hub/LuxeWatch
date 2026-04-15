import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Package, ShoppingCart, UserPlus, CheckCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'order' | 'product' | 'user' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: '1', type: 'order', title: 'New Order Received', message: 'Order #ORD-1024 has been placed by John Doe.', time: '2 mins ago', read: false },
  { id: '2', type: 'user', title: 'New Customer Registration', message: 'Jane Smith just created an account.', time: '1 hour ago', read: false },
  { id: '3', type: 'product', title: 'Low Stock Alert', message: 'Rolex Submariner Date is running low on stock (2 left).', time: '3 hours ago', read: true },
  { id: '4', type: 'system', title: 'System Update', message: 'The dashboard has been updated to version 2.1.0.', time: '1 day ago', read: true },
  { id: '5', type: 'order', title: 'Order Delivered', message: 'Order #ORD-0982 has been marked as delivered.', time: '2 days ago', read: true },
];

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const newNotification: Notification = {
        id: Date.now().toString(),
        type: 'order',
        title: 'New Order Received',
        message: `Order #ORD-${Math.floor(Math.random() * 10000)} has been placed.`,
        time: 'Just now',
        read: false
      };
      setNotifications(prev => [newNotification, ...prev]);
    }, 30000); // Add a new notification every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'order': return <ShoppingCart className="w-5 h-5 text-blue-500" />;
      case 'product': return <Package className="w-5 h-5 text-amber-500" />;
      case 'user': return <UserPlus className="w-5 h-5 text-green-500" />;
      case 'system': return <Bell className="w-5 h-5 text-purple-500" />;
      default: return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            Notifications 
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {unreadCount} New
              </span>
            )}
          </h2>
          <p className="text-sm text-zinc-500 mt-1">Stay updated with the latest activities.</p>
        </div>
        <button 
          onClick={markAllAsRead}
          className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-2"
        >
          <CheckCircle className="w-4 h-4" /> Mark all as read
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-100">
          <AnimatePresence>
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-zinc-500">No notifications found.</div>
            ) : (
              notifications.map((notification) => (
                <motion.div 
                  key={notification.id}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`p-6 flex gap-4 transition-colors ${notification.read ? 'bg-white' : 'bg-blue-50/30'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    notification.type === 'order' ? 'bg-blue-100' :
                    notification.type === 'product' ? 'bg-amber-100' :
                    notification.type === 'user' ? 'bg-green-100' :
                    'bg-purple-100'
                  }`}>
                    {getIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className={`text-sm font-medium ${notification.read ? 'text-gray-900' : 'text-black font-bold'}`}>
                        {notification.title}
                      </h4>
                      <span className="text-xs text-zinc-500 whitespace-nowrap ml-4">{notification.time}</span>
                    </div>
                    <p className="text-sm text-zinc-600 mb-3">{notification.message}</p>
                    
                    <div className="flex items-center gap-4">
                      {!notification.read && (
                        <button 
                          onClick={() => markAsRead(notification.id)}
                          className="text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          Mark as read
                        </button>
                      )}
                      <button 
                        onClick={() => deleteNotification(notification.id)}
                        className="text-xs font-medium text-red-600 hover:text-red-800 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
};

export default Notifications;
