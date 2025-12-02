// src/layouts/Sidebar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, User, LogOut } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="w-64 min-h-screen bg-[#f6f7fb] border-r border-gray-200 flex flex-col">

      {/* Logo / Brand */}
      <div className="flex items-center px-6 pt-6 pb-8">
        <div className="w-7 h-7 rounded-xl bg-purple-600 flex items-center justify-center text-white text-sm font-semibold mr-2">
          R
        </div>
        <span className="text-[18px] font-semibold tracking-tight text-gray-800">
          RECYCLEHUB
        </span>
      </div>

      {/* MAIN SECTION TITLE */}
      <div className="px-4 mb-2">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide text-gray-400">
          <span>Main</span>
          <span className="flex-1 h-px bg-gray-200" />
        </div>
      </div>

      {/* MAIN LINKS */}
      <nav className="px-2 space-y-1">
        {/* Dashboard */}
        <button
          onClick={() => navigate("/vendor/dashboard")}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-white hover:shadow-sm transition"
        >
          <LayoutDashboard className="w-5 h-5 text-gray-500" />
          <span>Dashboard</span>
        </button>

        {/* Orders */}
        <button
          onClick={() => navigate("/vendor/orders")}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-white hover:shadow-sm transition"
        >
          <Package className="w-5 h-5 text-gray-500" />
          <span>Orders</span>
        </button>
      </nav>

      {/* ACCOUNT SECTION TITLE */}
      <div className="px-4 mt-6 mb-2">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wide text-gray-400">
          <span>Account</span>
          <span className="flex-1 h-px bg-gray-200" />
        </div>
      </div>

      {/* ACCOUNT LINKS */}
      <nav className="px-2 space-y-1">
        {/* Profile */}
        <button
          onClick={() => navigate("/vendor/profile")}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-white hover:shadow-sm transition"
        >
          <User className="w-5 h-5 text-gray-500" />
          <span>Profile</span>
        </button>
      </nav>

      {/* Logout at bottom */}
      <div className="mt-auto px-2 pt-4 pb-6 border-t border-gray-200">
        <button
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 transition"
        >
          <LogOut className="w-5 h-5 text-red-600" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
