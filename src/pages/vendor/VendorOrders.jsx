import React, { useEffect, useState } from "react";
import api from "../../api";
import VendorLayout from "../../layouts/VendorLayout";
import { useNavigate } from "react-router-dom";
import { Bell, Sun, Moon, User, LogOut } from "lucide-react";

export default function VendorOrders() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user] = useState(storedUser);
  const [photo] = useState(
    storedUser?.profile_photo_url ||
      storedUser?.profile_photo ||
      "https://i.pravatar.cc/100"
  );

  const [showMenu, setShowMenu] = useState(false);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    api
      .get("/orders/vendor", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setOrders(res.data.orders || res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading orders:", err);
        setLoading(false);
      });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <VendorLayout>

      {/* MATRIX CYBER STYLES */}
      <style>{`
        .cyber-border {
          border:1px solid rgba(0,255,150,0.22);
          box-shadow:0 0 12px rgba(0,255,150,0.18);
        }
        .cyber-card {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(22px);
        }
        tr:hover {
          background: rgba(0,255,140,0.10) !important;
        }
        .animate-fadeIn {
          animation: fadeIn .25s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* TOP BAR */}
      <div className="relative z-[5000] flex justify-between items-center py-4 px-6 
        bg-white/70 dark:bg-[#0c0c0c] backdrop-blur-xl border-b border-green-400/10 
        shadow-[0_0_15px_rgba(0,255,140,0.15)] select-none">

        <h1 className="text-xl font-semibold tracking-tight text-green-500">
          Orders
        </h1>

        <div className="flex items-center gap-6">
          <Bell className="w-8 h-8 text-gray-500 dark:text-gray-300 cursor-pointer 
            hover:text-green-400 transition" />

          {theme === "light" ? (
            <Sun
              className="w-8 h-8 text-gray-500 cursor-pointer hover:text-green-400 transition"
              onClick={() => setTheme("dark")}
            />
          ) : (
            <Moon
              className="w-8 h-8 text-gray-300 cursor-pointer hover:text-green-400 transition"
              onClick={() => setTheme("light")}
            />
          )}

          {/* Avatar menu */}
          <div className="relative cursor-pointer">
            <div
              className="relative active:scale-95 transition"
              onClick={() => setShowMenu(!showMenu)}
            >
              <img
                src={photo}
                className="w-[60px] h-[60px] rounded-full border border-green-400 
                shadow-[0_0_12px_rgba(0,255,150,0.4)] object-cover"
                alt="profile"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 
                bg-green-500 border-[4px] border-white rounded-full shadow-[0_0_8px_#22c55e]"></span>
            </div>

            {showMenu && (
              <div className="absolute right-0 mt-3 bg-[#f4fff8]/90 dark:bg-[#0e0e0e]/90 
              backdrop-blur-xl cyber-border rounded-2xl w-72 py-3 px-3 z-[9999] animate-fadeIn">

                {/* user header */}
                <div className="flex items-center gap-4 px-2 pb-3 border-b border-green-400/25">
                  <div className="relative">
                    <img
                      src={photo}
                      className="w-12 h-12 rounded-full border border-green-400 
                      shadow-[0_0_10px_rgba(0,255,140,0.4)] object-cover"
                      alt="profile"
                    />
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 
                    bg-green-500 border-[4px] border-white rounded-full"></span>
                  </div>

                  <div>
                    <p className="text-[15px] font-semibold text-green-500">
                      {user?.name}
                    </p>
                    <p className="text-[12px] text-gray-500 dark:text-gray-400">
                      {user?.email}
                    </p>
                  </div>
                </div>

                {/* dropdown */}
                <div className="mt-2 flex flex-col">

                  <button
                    onClick={() => navigate("/vendor/profile")}
                    className="flex items-center gap-3 text-[14px] text-gray-700 
                    dark:text-gray-200 px-3 py-3 rounded-xl cursor-pointer 
                    hover:bg-green-500/10 transition active:scale-95"
                  >
                    <User className="w-5 h-5 text-green-400" />
                    <span>Profile</span>
                  </button>

                  <button
                    onClick={logout}
                    className="flex items-center gap-3 text-[14px] text-red-600 
                    px-3 py-3 rounded-xl cursor-pointer 
                    hover:bg-red-500/10 transition active:scale-95"
                  >
                    <LogOut className="w-5 h-5 text-red-600" />
                    <span>Logout</span>
                  </button>

                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* ORDERS CARD */}
      <div className="cyber-card cyber-border p-5 mt-6">

        <h2 className="text-green-500 text-lg font-bold mb-4">Order List</h2>

        {loading && (
          <p className="text-green-400">Loading orders...</p>
        )}

        {!loading && orders.length === 0 && (
          <p className="text-gray-400">No orders found.</p>
        )}

        {!loading && orders.length > 0 && (
          <table className="w-full text-sm">
            <thead className="text-green-400 text-xs uppercase border-b border-green-400/20">
              <tr>
                <th className="p-2 text-left">Client</th>
                <th className="p-2 text-left">Status</th>
                <th className="p-2 text-left">Amount</th>
                <th className="p-2 text-left">Date</th>
              </tr>
            </thead>

            <tbody className="text-grey-300 font-semibold">
              {orders.map((order) => {
                const formattedDate = order.created_at
                  ? order.created_at.substring(0, 10)
                  : "---";

                return (
                  <tr key={order.id} className="transition cursor-pointer">
                    <td className="p-2">{order.client_name || "---"}</td>

                    <td className="p-2 ">
                      <span
                        className={`px-2 py-1 text-[11px] rounded ${
                          order.status === "completed"
                            ? "bg-green-500/20 text-green-950"
                            : order.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-900"
                            : order.status === "scheduled"
                            ? "bg-blue-500/20 text-blue-800"
                            : "bg-gray-500/20 text-gray-300"
                        }`}
                      >
                        {order.status || "pending"}
                      </span>
                    </td>

                    <td className="p-2 text-purple-800 font-semibold">
                      ₹{order.price || "0"}
                    </td>

                    <td className="p-2">{formattedDate}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

      </div>
    </VendorLayout>
  );
}
