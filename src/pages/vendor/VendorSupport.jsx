import React, { useState, useEffect } from "react";
import VendorLayout from "../../layouts/VendorLayout";
import api from "../../api";
import { Bell, Sun, Moon, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function VendorSupport() {
  const [message, setMessage] = useState("");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMenu, setShowMenu] = useState(false);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user] = useState(storedUser);
  const [photo] = useState(
    storedUser?.profile_photo_url ||
      storedUser?.profile_photo ||
      "https://i.pravatar.cc/100"
  );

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

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = () => {
    api
      .get("/vendor/tickets", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setTickets(res.data.tickets || []);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  };

  const submitTicket = async () => {
    if (!message.trim()) return alert("Enter a message");

    try {
      await api.post(
        "/vendor/ticket/create",
        { message },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Ticket Submitted Successfully");
      setMessage("");
      fetchTickets();
    } catch (err) {
      console.error("Ticket submission failed:", err);
      alert("Error submitting ticket");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <VendorLayout>
      <style>{`
        .cyber-border {
          border:1px solid rgba(0,255,150,0.22);
          box-shadow:0 0 15px rgba(0,255,150,0.18);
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
          Support HUD
        </h1>

        <div className="flex items-center gap-6">
          <Bell className="w-8 h-8 text-gray-500 dark:text-gray-200 cursor-pointer hover:text-green-400 transition" />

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

      {/* TICKET INPUT */}
      <div className="cyber-card cyber-border rounded-xl p-4 mt-6">
        <h2 className="text-green-500 text-lg font-bold mb-3">
          Create Support Ticket
        </h2>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your issue..."
          className="w-full border border-green-400/20 bg-white/70 dark:bg-[#08120a] 
          backdrop-blur-md rounded p-3 h-24 text-sm text-grey-200 
          focus:ring-2 focus:ring-green-500 outline-none transition"
        />

        <button
          onClick={submitTicket}
          className="mt-3 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded 
          font-medium text-sm shadow-[0_0_15px_rgba(0,255,110,0.35)] transition"
        >
          Submit Ticket
        </button>
      </div>

      {/* TICKET LIST */}
      <div className="cyber-card cyber-border rounded-xl p-4 mt-6">
        <h2 className="text-green-500 text-lg font-bold mb-3">
          Your Support Tickets
        </h2>

        {loading && <p className="text-green-400">Loading tickets...</p>}

        {!loading && tickets.length === 0 && (
          <p className="text-gray-400">No tickets yet.</p>
        )}

        {tickets.map((t) => (
          <div key={t.id} className="border-b last:border-none border-green-400/10 py-3">

            <p className="text-[15px] text-red-600 font-medium">
              💬 {t.message}
            </p>

            <p className="text-xs text-grey-950 font-bold mt-1">
              Status:{" "}
              <span
                className={`font-semibold ${
                  t.status === "open"
                    ? "text-blue-800"
                    : t.status === "resolved"
                    ? "text-red-600"
                    : "text-blue-400"
                }`}
              >
                {t.status}
              </span>
            </p>

            {t.response && (
              <div className="bg-[#031008] border border-green-400/20 p-2 mt-2 rounded">
                <p className="text-xs font-medium text-green-300">
                  Admin response:
                </p>
                <p className="text-xs text-green-200">
                  {t.response}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </VendorLayout>
  );
}
