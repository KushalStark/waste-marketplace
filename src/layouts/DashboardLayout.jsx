import { Link, useLocation } from "react-router-dom";

export default function DashboardLayout({ children, role = "client" }) {
  const { pathname } = useLocation();

  const menus = {
    client: [
      { name: "Dashboard", path: "/", icon: "📊" },
      { name: "Listings", path: "/client/listings", icon: "🗂" },
      { name: "New Listing", path: "/new", icon: "➕" },
    ],

    vendor: [
      { name: "Vendor Dashboard", path: "/vendor", icon: "🚚" },
      { name: "Available Listings", path: "/vendor/available", icon: "🛒" },
      { name: "My Bids", path: "/vendor/bids", icon: "💰" },
      { name: "Pickup Schedule", path: "/vendor/pickups", icon: "📆" },
    ],

    admin: [
      { name: "Admin Dashboard", path: "/admin", icon: "🛠️" },
      { name: "User Management", path: "/admin/users", icon: "👥" },
      { name: "System Reports", path: "/admin/reports", icon: "📑" },
    ],
  };

  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md border-r border-gray-200">
        <div className="p-4 text-2xl font-extrabold text-green-700 border-b">
          WasteMarket <span className="text-green-500">♻️</span>
        </div>

        <nav className="p-4">
          <ul className="space-y-1 text-gray-700">
            {menus[role].map(item => {
              const isActive = pathname === item.path;
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-2 p-2 rounded transition 
                    ${isActive ? "bg-green-200 text-green-800 font-semibold" : "hover:bg-gray-100"}
                    `}
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Right side layout section */}
      <div className="flex-1 flex flex-col">

        {/* TOP NAVBAR */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">

          {/* SEARCH BAR */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search listings..."
              className="px-3 py-2 border border-gray-300 rounded-md w-72 focus:outline-none focus:ring-2 focus:ring-green-300"
            />
          </div>

          {/* USER ACTIONS */}
          <div className="flex items-center gap-6 text-gray-600">

            {/* Notifications */}
            <button className="text-xl hover:text-gray-900">🔔</button>

            {/* User profile */}
            <div className="flex items-center gap-2 cursor-pointer hover:text-gray-900">
              <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center">
                K
              </div>
              <span className="font-medium">Kushal</span>
              <span className="text-sm text-gray-400">(Client)</span>
            </div>

          </div>
        </header>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-10">
          {children}
        </main>
      </div>

    </div>
  );
}
