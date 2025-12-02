import React from "react";
import { Link } from "react-router-dom";

export default function ClientLayout({ children }) {
  return (
    <div className="flex">
      <div className="w-64 bg-gray-900 text-white min-h-screen p-4 space-y-4">
        <h2 className="text-xl font-semibold">Client Panel</h2>

        <Link to="/client/listings" className="block">View Listings</Link>
        <Link to="/client/orders" className="block">My Orders</Link>
        <Link to="/client/profile" className="block">Profile</Link>
      </div>

      <div className="flex-1 bg-gray-100 p-5">
        {children}
      </div>
    </div>
  );
}
