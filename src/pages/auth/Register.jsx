import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("client");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [profileImg, setProfileImg] = useState(null);
  const [previewImg, setPreviewImg] = useState(null);

  const [shake, setShake] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  // password live check
  const hasNumber = /\d/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  const hasMinLength = password.length >= 8;

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImg(file);
      setPreviewImg(URL.createObjectURL(file));
    }
  };

  const getStrengthLevel = () => {
    const score =
      (hasMinLength ? 1 : 0) +
      (hasNumber ? 1 : 0) +
      (hasUpper ? 1 : 0) +
      (hasSymbol ? 1 : 0);

    if (score <= 1) return "weak";
    if (score <= 3) return "medium";
    return "strong";
  };

  const strength = getStrengthLevel();

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    // password not valid
    if (!hasMinLength || !hasNumber || !hasUpper || !hasSymbol) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setErrorMsg("Please meet all password requirements ❗");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("role", role);
      formData.append("password", password);
      if (profileImg) formData.append("profile_photo", profileImg);

      await api.post("/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess(true);
    } catch (err) {
      console.error(err);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setErrorMsg("Registration failed. Try again.");
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black text-green-400">
      {/* Matrix code effect */}
      <div className="pointer-events-none absolute inset-0 opacity-35 matrix-rain" />

      {/* glow center aura */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.4),transparent_60%)]" />

      {/* floating particles */}
      {[...Array(22)].map((_, i) => (
        <div
          key={i}
          className="pointer-events-none absolute w-[3px] h-[3px] bg-green-400 rounded-full animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${2 + Math.random() * 3}s`,
            opacity: 0.3 + Math.random() * 0.5,
          }}
        />
      ))}

      {/* success ring */}
      {success && (
        <div className="pointer-events-none absolute w-[420px] h-[420px] rounded-full border border-green-400/60 success-ring" />
      )}

      {/* main card */}
      <div
        className={`relative w-[430px] mx-4 p-8 rounded-2xl 
        bg-black/40 border border-green-400/30 backdrop-blur-xl
        shadow-[0_0_25px_rgba(0,255,150,0.28)] animate-fadeIn 
        ${shake ? "animate-shakeX" : ""}`}
      >
        <h2 className="text-3xl font-bold text-center text-green-300 tracking-[0.25em] neon-text">
          REGISTER
        </h2>
        <p className="text-center text-green-500 text-[13px] mt-2 tracking-wide">
          INITIALIZE RECYCLEHUB PROFILE
        </p>

        {/* error message */}
        {errorMsg && (
          <p className="text-red-400 bg-red-900/30 border border-red-500/40 p-2 rounded text-center text-sm mt-4">
            {errorMsg}
          </p>
        )}

        {/* avatar */}
        <div className="flex justify-center mt-6">
          <label className="relative cursor-pointer">
            <img
              src={previewImg || "https://i.pravatar.cc/150"}
              className="w-24 h-24 rounded-full border border-green-400 shadow-[0_0_12px_rgba(34,197,94,0.6)] object-cover"
              alt="profile"
            />
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            <span className="absolute bottom-0 right-0 bg-green-400 w-7 h-7 rounded-full text-black text-xl flex items-center justify-center shadow-[0_0_8px_#22c55e]">
              +
            </span>
          </label>
        </div>

        {!success ? (
          <>
            {/* ================= FORM ================== */}
            <form className="mt-6 space-y-4" onSubmit={handleRegister}>
              
              <input
                className="form-field"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                className="form-field"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <select
                className="form-field"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="client">Client — Waste Generator</option>
                <option value="vendor">Vendor — Recycler & Collector</option>
              </select>

              {/* ================= PASSWORD ================== */}
              <div>
                <label className="text-[13px] ml-1 text-green-300">Password</label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-field pr-10 tracking-widest"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="password-eye"
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>

                {/* Strength bar */}
                <div className="mt-2 w-full h-2 bg-gray-900 rounded overflow-hidden">
                  <div
                    className={
                      "h-2 transition-all " +
                      (strength === "weak"
                        ? "bg-red-400 w-1/4"
                        : strength === "medium"
                        ? "bg-yellow-400 w-2/3"
                        : "bg-green-400 w-full")
                    }
                  />
                </div>

                <p
                  className={
                    "text-[11px] mt-1 " +
                    (strength === "weak"
                      ? "text-red-400"
                      : strength === "medium"
                      ? "text-yellow-300"
                      : "text-green-300")
                  }
                >
                  Password Strength: {strength.toUpperCase()}
                </p>

                {/* Password Requirements */}
                <ul className="mt-3 text-[11px] space-y-1 text-green-200">
                  <li className={hasMinLength ? "text-green-300" : "text-red-400"}>
                    {hasMinLength ? "✔" : "✖"} At least 8 characters
                  </li>
                  <li className={hasNumber ? "text-green-300" : "text-red-400"}>
                    {hasNumber ? "✔" : "✖"} Includes a number (0–9)
                  </li>
                  <li className={hasUpper ? "text-green-300" : "text-red-400"}>
                    {hasUpper ? "✔" : "✖"} Includes uppercase letter (A–Z)
                  </li>
                  <li className={hasSymbol ? "text-green-300" : "text-red-400"}>
                    {hasSymbol ? "✔" : "✖"} Includes a symbol (!@#$%)
                  </li>
                </ul>
              </div>

              <button type="submit" className="btn-green">
                SIGN UP
              </button>
            </form>

            {/* footer */}
            <p className="text-[12px] text-green-400/80 text-center mt-6">
              Already have an account?
              <Link to="/login" className="text-green-300 ml-1 hover:text-green-100 font-medium">
                LOGIN
              </Link>
            </p>
          </>
        ) : (
          <div className="mt-6 text-center space-y-4">
            <p className="text-sm text-green-300">✅ Registration successful!</p>
            <p className="text-xs text-green-200/80">Verification link sent to: {email}</p>
            <button onClick={() => navigate("/login")} className="btn-green mt-2">
              GO TO LOGIN
            </button>
          </div>
        )}
      </div>

      {/* EXTRA CSS */}
      <style>{`
        .form-field {
          width: 100%;
          background-color: rgba(0,0,0,0.55);
          border: 1px solid rgba(34,197,94,0.35);
          padding: 12px;
          border-radius: 8px;
          font-size: 14px;
          color: #a8ffbf;
          transition: 0.2s;
        }
        .form-field:focus {
          outline: none;
          border-color: rgba(34,197,94,0.8);
          box-shadow: 0 0 10px rgba(34,197,94,0.4);
        }

        .btn-green {
          width: 100%;
          padding: 12px;
          background-color: #22c55e;
          color: black;
          border-radius: 8px;
          font-weight: bold;
          transition: 0.2s;
        }
        .btn-green:hover {
          background-color: #2ee578;
          box-shadow: 0 0 10px #22c55e;
        }
        .btn-green:active { transform: scale(0.96); }

        .password-eye {
          position: absolute;
          top: 50%;
          right: 10px;
          transform: translateY(-50%);
          cursor: pointer;
          font-size: 14px;
          color: #7bffae;
        }

        @keyframes shakeX {
          0% { transform: translateX(-8px); }
          25% { transform: translateX(8px); }
          50% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
          100% { transform: translateX(0); }
        }
        .animate-shakeX {
          animation: shakeX 0.4s ease-in-out;
        }

        @keyframes successPulse {
          0% { transform: scale(0.8); opacity: 0.7; }
          60% { transform: scale(1.15); opacity: 0; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        .success-ring {
          animation: successPulse 1.6s ease-out infinite;
        }

        .neon-text {
          text-shadow: 0 0 8px #22c55e, 0 0 14px #22c55e;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeInUp 0.4s ease-out;
        }

        .matrix-rain {
          background-image: linear-gradient(
            to bottom,
            rgba(34,197,94,0.5) 2px,
            transparent 2px
          );
          background-size: 3px 18px;
          background-repeat: repeat-x;
          animation: matrixFall 18s linear infinite;
        }

        @keyframes matrixFall {
          from { background-position-y: -100%; }
          to { background-position-y: 100%; }
        }
      `}</style>
    </div>
  );
}
