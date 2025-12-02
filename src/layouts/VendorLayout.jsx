// src/layouts/VendorLayout.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Headphones,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function VendorLayout({ children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(260); // resizable width
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Load user (if needed later)
  const [user, setUser] = useState(null);
  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
  }, []);

  // Dark / Light mode
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // === Resize drag handler ===
  const handleDragStart = (e) => {
    e.preventDefault();
    if (collapsed) setCollapsed(false); // expand if dragging from collapsed
    const startX = e.clientX;
    const startWidth = sidebarWidth;

    const onMouseMove = (ev) => {
      const delta = ev.clientX - startX;
      const newWidth = Math.min(320, Math.max(210, startWidth + delta));
      setSidebarWidth(newWidth);
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  // Shared style bits
  const baseBtn =
    "relative flex items-center py-3.5 rounded-xl text-[17px] transition-all duration-200 cursor-pointer";
  const hoverFx =
    "hover:bg-white/60 dark:hover:bg-white/10 hover:shadow-[0_8px_20px_rgba(88,28,135,0.20)]";
  const inactiveText = "text-gray-700 dark:text-gray-300";

  const glassActive =
    "bg-white/80 dark:bg-white/10 border border-white/70 dark:border-white/15 backdrop-blur-md shadow-[0_12px_32px_rgba(15,23,42,0.25)] text-purple-900 dark:text-purple-200";

  const isActive = (path) => pathname === path;

  // MENU DATA
  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/vendor/dashboard",
    },
    {
      label: "Orders",
      icon: Package,
      path: "/vendor/orders",
    },
    {
      label: "Support",
      icon: Headphones,
      path: "/vendor/support",
    },
    {
      label: "Profile",
      icon: User,
      path: "/vendor/profile",
    },
  ];

  return (
    <div className="flex bg-[#fafbff] dark:bg-[#050509]">
      {/* ======================= SIDEBAR ======================= */}
      <div
        className="relative flex flex-col min-h-screen bg-[#f6f7fb] dark:bg-[#101014] border-r border-gray-200 dark:border-[#252538] transition-all duration-300"
        style={{ width: collapsed ? 80 : sidebarWidth }}
      >
        {/* Collapse toggle (floating pill) */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-7 w-7 h-7 rounded-full bg-white dark:bg-[#1e1e2a] border border-gray-200 dark:border-[#32324a] shadow-sm flex items-center justify-center cursor-pointer hover:shadow-md transition"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          )}
        </button>

        {/* Resize drag handle */}
        <div
          onMouseDown={handleDragStart}
          className="absolute top-0 right-0 h-full w-1 cursor-col-resize bg-transparent hover:bg-purple-400/40 transition-colors duration-150"
        />

        {/* Logo */}
        <div
          className={`flex items-center ${
            collapsed ? "justify-center px-0" : "px-6"
          } pt-8 pb-8`}
        >
          <div className="w-9 h-9 rounded-2xl bg-purple-600 flex items-center justify-center text-white text-base font-bold shadow-[0_10px_25px_rgba(124,58,237,0.6)] mr-2">
            R
          </div>
          {!collapsed && (
            <span className="text-[19px] font-semibold tracking-tight text-gray-900 dark:text-gray-100">
              RECYCLEHUB
            </span>
          )}
        </div>

        {/* MAIN label */}
        {!collapsed && (
          <div className="px-5 mb-3">
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-gray-400">
              <span>Main</span>
              <span className="flex-1 h-px bg-gray-300" />
            </div>
          </div>
        )}

        {/* ====== MENU ====== */}
        <nav className="px-3 space-y-2 mt-1">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <div key={item.path} className="relative group">
                <button
                  onClick={() => navigate(item.path)}
                  className={`${baseBtn} ${
                    active ? glassActive : inactiveText
                  } ${hoverFx} ${collapsed ? "justify-center" : "pl-5 pr-3 gap-4"}`}
                >
                  {/* Animated highlight bar */}
                  {active && (
                    <span className="absolute left-1 top-1 bottom-1 w-4 rounded-full bg-gradient-to-b from-purple-500 to-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.9)] scale-y-100 opacity-100 transition-all duration-300" />
                  )}

                  <Icon
                    className={`w-6 h-6 relative z-1 ${
                      active
                        ? "text-purple-600 dark:text-purple-300 drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  />

                  {!collapsed && (
                    <span className="relative z-1 font-medium">{item.label}</span>
                  )}
                </button>

                {/* Tooltip when collapsed */}
                {collapsed && (
                  <div className="pointer-events-none absolute left-[82%] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <div className="rounded-lg bg-slate-900/95 text-white text-xs px-2.5 py-1 shadow-lg border border-white/10">
                      {item.label}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* ACCOUNT label */}
        {!collapsed && (
          <div className="px-5 mt-7 mb-3">
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-gray-400">
              <span>Account</span>
              <span className="flex-1 h-px bg-gray-300" />
            </div>
          </div>
        )}

        {/* Logout */}
        <div className="mt-auto px-3 pt-3 pb-6">
          <div className="relative group">
            <button
              onClick={() => {
                localStorage.clear();
                navigate("/login");
              }}
              className={`${baseBtn} justify-center ${
                collapsed ? "" : "pl-5 pr-3 gap-4"
              } text-red-600 border border-red-200/70 bg-red-50/70 hover:bg-red-100/80 dark:bg-red-500/10 dark:border-red-500/40 dark:hover:bg-red-500/20`}
            >
              <LogOut className="w-6 h-6" />
              {!collapsed && <span className="font-medium">Logout</span>}
            </button>

            {/* Tooltip for logout when collapsed */}
            {collapsed && (
              <div className="pointer-events-none absolute left-[82%] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                <div className="rounded-lg bg-slate-900/95 text-white text-xs px-2.5 py-1 shadow-lg border border-white/10">
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ======================= MAIN CONTENT ======================= */}
      <div className="flex-1 min-h-screen">
        {children}
      </div>
    </div>
  );
}
