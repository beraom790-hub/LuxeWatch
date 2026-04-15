import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { AdminProvider } from './context/AdminContext';
import ClientRoutes from './routes/ClientRoutes';
import AdminRoutes from './routes/AdminRoutes';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <ShopProvider>
      <AdminProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/admin/*" element={<AdminRoutes />} />
            <Route path="/*" element={<ClientRoutes />} />
          </Routes>
        </Router>
      </AdminProvider>
    </ShopProvider>
  );
}
