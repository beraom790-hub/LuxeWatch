import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminLayout from '../components/admin/AdminLayout';
import Dashboard from '../pages/admin/Dashboard';
import Products from '../pages/admin/Products';
import AddProduct from '../pages/admin/AddProduct';
import Orders from '../pages/admin/Orders';
import Customers from '../pages/admin/Customers';
import Analytics from '../pages/admin/Analytics';
import Notifications from '../pages/admin/Notifications';
import Settings from '../pages/admin/Settings';
import AdminErrorBoundary from '../components/admin/AdminErrorBoundary';

const AdminRoutes: React.FC = () => {
  return (
    <AdminErrorBoundary>
      <Routes>
        <Route path="" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </AdminErrorBoundary>
  );
};

export default AdminRoutes;
