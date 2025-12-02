import React from "react";
import { useNavigate } from "react-router-dom";

export default function VendorNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold text-green-700">WasteMarket</h1>

        <div className="flex items-center space-x-6 text-gray-700">

          <button onClick={() => navigate("/vendor")}
            className="hover:text-green-600 transition">
            Dashboard
          </button>

          <button onClick={() => navigate("/vendor/orders")}
            className="hover:text-green-600 transition">
            Orders
          </button>

          <button onClick={() => navigate("/vendor/account")}
            className="hover:text-green-600 transition">
            Account
          </button>

          <button
            onClick={handleLogout}
            className="text-red-500 hover:text-red-600"
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}
