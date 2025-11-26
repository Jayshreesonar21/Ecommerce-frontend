import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <nav className="w-full bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow">
      <Link to="/" className="text-xl font-bold">
        Ecommerce
      </Link>

      <div className="flex gap-4 items-center">

        {/* If Not Logged In */}
        {!user && (
          <>
            <Link to="/login" className="hover:text-blue-400">Login</Link>
            <Link to="/register" className="hover:text-blue-400">Register</Link>
          </>
        )}

        {/* If Logged In */}
        {user && (
          <>
            {/* CUSTOMER */}
            {user.role?.name === "CUSTOMER" && (
              <>
                <Link to="/cart" className="hover:text-blue-400">Cart</Link>
                <Link to="/orders" className="hover:text-blue-400">My Orders</Link>
              </>
            )}

            {/* SELLER */}
            {user.role?.name === "SELLER" && (
              <Link to="/seller/create-product" className="hover:text-blue-400">
                Add Product
              </Link>
            )}

            {/* ADMIN */}
            {user.role?.name === "ADMIN" && (
              <Link to="/admin/dashboard" className="hover:text-blue-400">
                Dashboard
              </Link>
            )}

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
