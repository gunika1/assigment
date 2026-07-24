import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  // Load the same fonts used across the rest of LeadFlow.
  useEffect(() => {
    const id = "leadflow-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);

      // Save Token
      localStorage.setItem("token", res.data.token);

      // Save User Data
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Go Dashboard
      nav("/dashboard");
    } catch (err) {
      setMsg(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0B0E1D] via-[#12172B] to-[#1B2140] px-5"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-md">
        <div className="flex items-center gap-3 mb-6 justify-center">
          <div className="bg-[#E8A33D] text-[#12172B] w-10 h-10 rounded-xl flex items-center justify-center font-bold">
            L
          </div>
          <span
            className="text-white text-xl font-semibold"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            LeadFlow
          </span>
        </div>

        <form
          onSubmit={submit}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <h1
            className="text-3xl font-semibold text-white mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Welcome back
          </h1>

          <p className="text-slate-400 mb-8 text-sm">
            Sign in to your leads workspace.
          </p>

          <input
            type="email"
            placeholder="Email"
            className="w-full mb-4 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:ring-2 focus:ring-[#E8A33D]/60 placeholder:text-slate-500"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-5 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:ring-2 focus:ring-[#E8A33D]/60 placeholder:text-slate-500"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#E8A33D] hover:bg-[#d99529] text-[#12172B] font-semibold transition shadow-lg text-sm"
          >
            Log in
          </button>

          {msg && (
            <p className="text-rose-400 mt-4 text-center text-sm">{msg}</p>
          )}

          <p className="text-slate-400 text-center mt-6 text-sm">
            No account?{" "}
            <Link to="/register" className="text-[#E8A33D] hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}