import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errorMsg, setErrorMsg] = useState("");
  const [shake, setShake] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/api/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // redirect
      if (res.data.role === "vendor") return (window.location.href = "/vendor/dashboard");
      if (res.data.role === "client") return (window.location.href = "/client/dashboard");
      if (res.data.role === "admin") return (window.location.href = "/admin");

    } catch (err) {
      setErrorMsg("Incorrect email or password ❗");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
    setLoading(false);
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black text-green-400">

      {/* MATRIX BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 opacity-35 matrix-rain" />

      {/* AURA GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.4),transparent_60%)]" />

      {/* PARTICLES */}
      {[...Array(18)].map((_, i) => (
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

      {/* CARD */}
      <div
        className={`relative w-[420px] mx-4 p-8 rounded-2xl 
        bg-black/40 border border-green-400/30 backdrop-blur-xl
        shadow-[0_0_25px_rgba(0,255,150,0.28)]
        animate-fadeIn
        ${shake ? "animate-shakeX" : ""}`}
      >

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center text-green-300 tracking-[0.25em] neon-text">
          LOGIN
        </h2>
        <p className="text-center text-green-500 text-[13px] mt-2 tracking-wide">
          ACCESSING SECURE RECYCLEHUB SYSTEM
        </p>

        {/* ERROR */}
        {errorMsg && (
          <p className="text-red-400 bg-red-900/30 border border-red-500/40 p-2 rounded text-center text-sm mt-4">
            {errorMsg}
          </p>
        )}

        {/* FORM */}
        <form onSubmit={handleLogin} className="mt-6 space-y-4">

          {/* EMAIL */}
          <div>
            <label className="text-[13px] ml-1 text-green-300">Email</label>
            <input
              type="email"
              autoComplete="email"
              className="w-full bg-black/50 text-green-300 border border-green-500/40 
              p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
              placeholder="neo@matrix.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-[13px] ml-1 text-green-300">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className="w-full bg-black/50 text-green-300 border border-green-500/40 
                p-3 rounded-lg pr-10 focus:ring-2 focus:ring-green-500 focus:outline-none tracking-widest"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-2 flex items-center text-green-300 text-sm"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-3 bg-green-400 text-black font-semibold rounded-lg 
            transition hover:bg-green-300 hover:shadow-[0_0_12px_#22c55e] active:scale-95 disabled:opacity-40"
          >
            {loading ? "VERIFYING..." : "LOGIN"}
          </button>

        </form>

        {/* FOOTER */}
        <p className="text-[12px] text-green-400/80 text-center mt-6">
          New user?
          <Link
            to="/register"
            className="text-green-300 ml-1 hover:text-green-100 font-medium"
          >
            REGISTER NOW
          </Link>
        </p>
      </div>

      {/* MATRIX EFFECT CSS */}
      <style>{`
        .neon-text {
          text-shadow: 0 0 8px #22c55e, 0 0 16px #22c55e;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeInUp 0.6s ease-out;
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
