import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ProductList from './pages/products/ProductList';
import ProductCreate from './pages/products/ProductCreate';
import Cart from './pages/customer/Cart';
import Orders from './pages/customer/Orders';
import Dashboard from './pages/admin/Dashboard';
import { ProtectedRoute, RoleRoute } from './components';
import Navbar from './components/Navbar';

const App = () => (
  <>
    <Navbar />

    <Routes>
      <Route path="/" element={<ProductList />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Seller */}
      <Route
        path="/seller/create-product"
        element={
          <RoleRoute role="SELLER">
            <ProductCreate />
          </RoleRoute>
        }
      />

      {/* Customer */}
      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }
      />

      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      />

      {/* Admin */}
      <Route
        path="/admin/dashboard"
        element={
          <RoleRoute role="ADMIN">
            <Dashboard />
          </RoleRoute>
        }
      />

    </Routes>
  </>
);

export default App;
