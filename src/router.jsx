import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import VendorOrders from "./pages/vendor/VendorOrders";
import VendorAccount from "./pages/vendor/VendorAccount";
import VendorSupport from "./pages/vendor/VendorSupport";
import Register from "./pages/auth/Register";


export default function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route path="/vendor/dashboard" element={<VendorDashboard />} />
      <Route path="/vendor/orders" element={<VendorOrders />} />
      <Route path="/vendor/profile" element={<VendorAccount />} />
      <Route path="/vendor/support" element={<VendorSupport />} />

      <Route path="*" element={<Navigate to="/vendor/dashboard" replace />} />
      <Route path="/register" element={<Register />} />


    </Routes>
  );
}
