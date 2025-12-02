import React, { useEffect, useState } from "react";
import api from "../../api";
import { useNavigate } from "react-router-dom";
import VendorLayout from "../../layouts/VendorLayout";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import { Bell, Sun, Moon, User, LogOut } from "lucide-react";

export default function VendorDashboard() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user] = useState(storedUser);
  const [photo] = useState(
    storedUser?.profile_photo_url ||
      storedUser?.profile_photo ||
      "https://i.pravatar.cc/100"
  );

  const [showMenu, setShowMenu] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const [listings, setListings] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const defaultPosition = [12.9716, 77.5946];

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "vendor") {
      navigate("/login");
      return;
    }

    api
      .get("/listings")
      .then((res) => setListings(res.data))
      .catch((err) => console.log(err));
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const listingsCompletedCount = listings.filter(
    (x) => x.status === "completed"
  ).length;
  const listingsPendingCount = listings.filter(
    (x) => x.status === "pending"
  ).length;

  return (
    <VendorLayout topBar>
      <style>{`
        .animate-fadeIn {
          animation: fadeIn .22s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .cyber-border {
          border:1px solid rgba(0,255,150,0.22);
          box-shadow:0 0 12px rgba(0,255,150,0.18);
        }
        .cyber-card {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(22px);
        }
      `}</style>

      {/* =============== TOP BAR =============== */}
      <div className="relative z-[5000] flex justify-between items-center py-4 px-6 
      bg-white/70 dark:bg-[#0c0c0c] backdrop-blur-xl border-b border-green-400/10 
      shadow-[0_0_15px_rgba(0,255,140,0.15)] select-none">

        <h1 className="text-xl font-semibold tracking-tight text-green-500">
          Dashboard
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

          {/* avatar menu */}
          <div className="relative cursor-pointer">

            <div
              className="relative active:scale-95 transition"
              onClick={() => setShowMenu(!showMenu)}
            >
              <img
                src={photo}
                className="w-[60px] h-[60px] rounded-full border border-green-400 shadow-[0_0_12px_rgba(0,255,150,0.4)] object-cover"
                alt="profile"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 
              bg-green-500 border-[4px] border-white rounded-full shadow-[0_0_8px_#22c55e]"></span>
            </div>

            {showMenu && (
              <div className="absolute right-0 mt-3 bg-[#f4fff8]/90 dark:bg-[#0e0e0e]/90 
              backdrop-blur-xl cyber-border rounded-2xl w-72 py-3 px-3 z-[9999] animate-fadeIn">

                {/* user */}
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

      {/* =============== METRICS =============== */}
      <div className="grid grid-cols-3 gap-6 mt-6">

        <div className="cyber-card p-5 col-span-2 cyber-border">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-green-500 text-lg font-bold">Vendor Earnings</h2>
          </div>

          <div className="flex gap-10 mb-6 text-green-400">
            <div>
              <p className="text-3xl font-semibold">₹600</p>
              <p className="text-sm text-gray-500">Total Earnings</p>
            </div>
            <div>
              <p className="text-3xl font-semibold">₹600</p>
              <p className="text-sm text-gray-500">This Month</p>
            </div>
            <div>
              <p className="text-3xl font-semibold">₹30</p>
              <p className="text-sm text-gray-500">Commission</p>
            </div>
          </div>
        </div>

        <div className="cyber-card p-5 cyber-border">
          <h2 className="text-green-500 text-lg font-bold mb-3">Quick Stats</h2>

          <div className="flex justify-between py-2 text-sm text-green-200">
            <p className="text-sm text-gray-500">Total Pickups</p>
            <p className="font-semibold text-purple-600">{listings.length}</p>
          </div>

          <div className="flex justify-between py-2 text-sm text-green-200">
            <p className="text-sm text-gray-500">Completed</p>
            <p className="font-semibold text-green-700">{listingsCompletedCount}</p>
          </div>

          <div className="flex justify-between py-2 text-sm text-green-200">
            <p className="text-sm text-gray-500">Pending</p>
            <p className="font-semibold text-red-500">{listingsPendingCount}</p>
          </div>
        </div>
      </div>

      {/* =============== CYBER TABLE =============== */}
      <style>{`
        tr:hover {
          background: rgba(0,255,140,0.10) !important;
        }
      `}</style>

      <div className="cyber-card p-5 mt-6 cyber-border">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-green-500 text-lg font-bold">Pickup List</h2>
        </div>

        <table className="w-full text-sm cyber-table">
          <thead className="text-green-400 text-xs uppercase border-b border-green-400/20">
            <tr>
              <th className="p-2 text-left">Client</th>
              <th className="p-2 text-left">Material</th>
              <th className="p-2 text-left">Qty</th>
              <th className="p-2 text-left">Location</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Price</th>
              <th className="p-2 text-left">Status</th>
            </tr>
          </thead>

          <tbody className="text-purple-400">
            {listings.map((item) => (
              <tr key={item.id} className="transition cursor-pointer">
                <td className="p-2">{item.client_name}</td>
                <td className="p-2">{item.type}</td>
                <td className="p-2">{item.quantity}</td>
                <td className="p-2">{item.location}</td>
                <td className="p-2">{item.pickup_date}</td>
                <td className="p-2 text-green-400">₹{item.price}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 text-[11px] rounded ${
                      item.status === "completed"
                        ? "bg-green-500/20 text-green-300"
                        : item.status === "pending"
                        ? "bg-yellow-500/20 text-yellow-300"
                        : "bg-blue-500/20 text-blue-300"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>

      {/* =============== MAP + CALENDAR =============== */}
      <div className="grid grid-cols-2 gap-6 mt-6">

        <div className="cyber-card p-4 cyber-border">
          <h2 className="text-green-500 text-lg font-bold mb-2">Pickup Locations</h2>

          <MapContainer
            center={defaultPosition}
            zoom={12}
            style={{ height: "280px", borderRadius: "10px", filter: "brightness(1)" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
            />

            {listings.map((loc, i) => (
              <Marker
                key={i}
                position={[
                  Number(loc.latitude) || 12.9716,
                  Number(loc.longitude) || 77.5946
                ]}
              >
                <Popup>
                  📍 <b>{loc.type}</b> <br />
                  Qty: {loc.quantity}
                  <br />
                  {loc.location}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="cyber-card p-4 cyber-border">
          <h2 className="text-green-500 text-lg font-bold mb-2">Calendar</h2>

          <Calendar
            value={selectedDate}
            onChange={setSelectedDate}
            className="rounded-xl border border-green-400/25 shadow-[0_0_8px_rgba(0,255,150,0.12)] 
            bg-[#021004]/40 text-purple-800 font-semibold"
          />

          <p className="mt-4 text-sm text-green-900">
            Selected: {selectedDate.toDateString()}
          </p>
        </div>
      </div>

    </VendorLayout>
  );
}
