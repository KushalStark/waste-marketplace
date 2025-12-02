import React from "react";
import { Outlet, Link } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary to-primaryDark text-white items-center justify-center p-12">
        <div className="max-w-md space-y-4">
          <h1 className="text-4xl font-bold">
            Smart Waste Marketplace
          </h1>
          <p className="text-slate-100">
            Connect clients and certified vendors for fair, transparent, and eco-friendly
            waste recycling.
          </p>
          <ul className="space-y-2 text-sm">
            <li>• Real-time bidding for best price</li>
            <li>• Verified vendors & compliance tracking</li>
            <li>• Optimized pickups to reduce carbon footprint</li>
          </ul>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="mb-6 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">WM</span>
              </div>
              <span className="font-semibold text-slate-800">
                Waste Marketplace
              </span>
            </Link>
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
