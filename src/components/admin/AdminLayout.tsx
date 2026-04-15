import React from 'react';
import { NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Bell, 
  Settings,
  LogOut
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

const AdminLayout: React.FC = () => {
  const { user, logout, isHydrated } = useShop();
  const navigate = useNavigate();

  if (!isHydrated) {
    return (
      <div className="flex h-screen bg-zinc-50 items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-zinc-500">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const navItems = [
    { path: '/admin', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', end: true },
    { path: '/admin/products', icon: <Package className="w-5 h-5" />, label: 'Products', end: true },
    { path: '/admin/products/add', icon: <PlusCircle className="w-5 h-5" />, label: 'Add Product' },
    { path: '/admin/orders', icon: <ShoppingCart className="w-5 h-5" />, label: 'Orders' },
    { path: '/admin/customers', icon: <Users className="w-5 h-5" />, label: 'Customers' },
    { path: '/admin/analytics', icon: <BarChart3 className="w-5 h-5" />, label: 'Analytics' },
    { path: '/admin/notifications', icon: <Bell className="w-5 h-5" />, label: 'Notifications' },
    { path: '/admin/settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-zinc-50 overflow-hidden font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col flex-shrink-0">
        <div className="h-20 flex items-center px-6 border-b border-gray-200">
          <span className="font-serif text-2xl font-bold tracking-tighter text-gray-900 cursor-pointer" onClick={() => navigate('/')}>
            LUXE<span className="text-gray-400">ADMIN</span>
          </span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-black text-white font-bold' 
                    : 'text-zinc-500 hover:bg-zinc-100 hover:text-gray-900 font-medium'
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200 space-y-2">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-zinc-500 hover:text-gray-900 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            <LayoutDashboard className="w-5 h-5" />
            View Store
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-zinc-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 flex-shrink-0">
          <h1 className="text-xl font-semibold text-gray-900">Admin Portal</h1>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate('/admin/notifications')}
              className="relative text-zinc-400 hover:text-gray-900 transition-colors"
            >
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-zinc-200 rounded-full overflow-hidden">
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'Admin')}&background=000&color=fff`} alt={user.name} referrerPolicy="no-referrer" />
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-900">{user.name || 'Admin User'}</p>
                <p className="text-xs text-zinc-500">{user.email || 'admin@luxewatch.com'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

export default AdminLayout;
