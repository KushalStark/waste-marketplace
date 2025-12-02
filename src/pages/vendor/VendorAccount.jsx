// src/pages/vendor/VendorAccount.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import VendorLayout from "../../layouts/VendorLayout";
import api from "../../api";
import { Bell, Sun, Moon, User, LogOut } from "lucide-react";

export default function VendorAccount() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [success, setSuccess] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const [user, setUser] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company_name: "",
    address: "",
    password: "",
    password_confirmation: "",
  });

  // ==================== THEME ====================
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // ==================== LOAD USER ====================
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (!token || !storedUser || storedUser.role !== "vendor") {
      navigate("/login");
      return;
    }

    setUser(storedUser);
    setForm((prev) => ({
      ...prev,
      name: storedUser.name || "",
      email: storedUser.email || "",
      phone: storedUser.phone || "",
      company_name: storedUser.company_name || "",
      address: storedUser.address || "",
    }));

    setPhotoPreview(
      storedUser.profile_photo_url ||
        storedUser.profile_photo ||
        "https://i.pravatar.cc/100"
    );

    setLoading(false);
  }, [navigate]);

  // ==================== FORM CHANGE ====================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
    setSuccess("");
  };

  // ==================== PHOTO UPLOAD ====================
  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));

    try {
      const formData = new FormData();
      formData.append("profile_photo", file);

      const res = await api.post("/upload-photo", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });

      const updatedUser = res.data.user;
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);

      setSuccess("Profile photo updated successfully 👍");
    } catch (err) {
      setError("Failed to upload photo");
    }
  };

  // ==================== UPDATE PROFILE ====================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const res = await api.post("/update-profile", form, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const updatedUser = res.data.user;
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setForm((prev) => ({
        ...prev,
        password: "",
        password_confirmation: "",
      }));

      setSuccess("Profile updated successfully 🎉");
    } catch (err) {
      setError("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // ==================== LOGOUT ====================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ==================== UI ====================
  if (loading) {
    return (
      <VendorLayout>
        <p className="p-6 text-green-400">Loading Profile…</p>
      </VendorLayout>
    );
  }

  return (
    <VendorLayout>
      {/* ===== CSS ===== */}
      <style>{`
        .cyber-border {
          border:1px solid rgba(0,255,150,0.22);
          box-shadow:0 0 15px rgba(0,255,150,0.18);
        }
        .cyber-card {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(18px);
        }
      `}</style>

      {/* ===== TOP BAR ===== */}
      <div className="relative flex justify-between items-center py-4 px-6 
        bg-white/70 dark:bg-[#0c0c0c] backdrop-blur-xl border-b border-green-400/10 
        shadow-[0_0_15px_rgba(0,255,140,0.15)] select-none">

        <h1 className="text-xl font-semibold tracking-tight text-green-500">
          Account Settings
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
                src={photoPreview}
                className="w-[60px] h-[60px] rounded-full border border-green-400 
                      shadow-[0_0_12px_rgba(0,255,150,0.4)] object-cover"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 
                      bg-green-500 border-4 border-white rounded-full shadow-[0_0_8px_#22c55e]" />
            </div>

            {showMenu && (
              <div className="absolute right-0 mt-3 
                  bg-white/90 dark:bg-[#0e0e0e]/90 
                  backdrop-blur-xl cyber-border rounded-2xl w-72 py-3 px-3 
                  z-[9999]">

                <div className="flex items-center gap-4 px-2 pb-3 border-b border-green-400/25">
                  <img
                    src={photoPreview}
                    className="w-12 h-12 rounded-full border border-green-400 object-cover"
                  />
                  <div>
                    <p className="text-[15px] font-semibold text-green-500">
                      {user?.name}
                    </p>
                    <p className="text-[12px] text-gray-500 dark:text-gray-400">
                      {user?.email}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/vendor/account")}
                  className="flex items-center gap-3 text-[14px] text-gray-200 
                  px-3 py-3 rounded-xl hover:bg-green-500/10 active:scale-95 transition"
                >
                  <User className="w-5 h-5 text-green-400" />
                  Account
                </button>

                <button
                  onClick={logout}
                  className="flex items-center gap-3 text-[14px] text-red-600 
                  px-3 py-3 rounded-xl hover:bg-red-500/10 active:scale-95 transition"
                >
                  <LogOut className="w-5 h-5 text-red-500" />
                  Logout
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="grid grid-cols-3 gap-6 p-6">

        {/* ================= FORM ================= */}
        <div className="cyber-card cyber-border p-6 col-span-2">

          <h2 className="text-green-400 text-lg font-bold mb-4">
            Edit Profile
          </h2>

          {error && (
            <div className="mb-4 text-sm text-red-500 bg-red-900/20 border border-red-600 rounded px-3 py-2">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 text-sm text-green-300 bg-green-900/20 border border-green-400 rounded px-3 py-2">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-gray-800">

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label>Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-green-400 bg-transparent rounded px-3 py-2"
                />
              </div>

              <div>
                <label>Email</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-green-400 bg-transparent rounded px-3 py-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label>Phone</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border border-green-400 bg-transparent rounded px-3 py-2"
                />
              </div>

              <div>
                <label>Company name</label>
                <input
                  name="company_name"
                  value={form.company_name}
                  onChange={handleChange}
                  className="w-full border border-green-400 bg-transparent rounded px-3 py-2"
                />
              </div>
            </div>

            <div>
              <label>Address</label>
              <textarea
                name="address"
                rows={3}
                value={form.address}
                onChange={handleChange}
                className="w-full border border-green-400 bg-transparent rounded px-3 py-2"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label>New Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full border border-green-400 bg-transparent rounded px-3 py-2"
                />
              </div>

              <div>
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="password_confirmation"
                  value={form.password_confirmation}
                  onChange={handleChange}
                  className="w-full border border-green-400 bg-transparent rounded px-3 py-2"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-8 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded transition disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </form>
        </div>

        {/* ================= PHOTO SECTION ================= */}
        <div className="cyber-card cyber-border p-6 flex flex-col items-center">
          <h2 className="text-green-900 text-lg font-bold mb-4">
            Profile Photo
          </h2>

          <img
            src={photoPreview}
            className="w-28 h-28 rounded-full border-4 border-green-400 shadow-lg object-cover mb-4"
          />

          <label className="cursor-pointer text-sm text-green-700">
            <span className="px-4 py-2 border border-green-400 rounded">
              Choose photo
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </label>
        </div>
      </div>
    </VendorLayout>
  );
}
