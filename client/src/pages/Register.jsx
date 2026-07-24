import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("success"); // "success" | "error"
  const [loading, setLoading] = useState(false);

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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      await API.post("/auth/register", form);
      setMsg("Registration successful — redirecting...");
      setMsgType("success");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (err) {
      setMsg(err.response?.data?.message || "Registration failed");
      setMsgType("error");
    } finally {
      setLoading(false);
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
            Create account
          </h1>

          <p className="text-slate-400 mb-8 text-sm">
            Register to manage your CRM workspace.
          </p>

          <input
            name="name"
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full mb-4 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:ring-2 focus:ring-[#E8A33D]/60 placeholder:text-slate-500"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full mb-4 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:ring-2 focus:ring-[#E8A33D]/60 placeholder:text-slate-500"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full mb-5 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:ring-2 focus:ring-[#E8A33D]/60 placeholder:text-slate-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#E8A33D] hover:bg-[#d99529] text-[#12172B] font-semibold transition shadow-lg disabled:opacity-50 text-sm"
          >
            {loading ? "Creating..." : "Register"}
          </button>

          {msg && (
            <p
              className={`mt-4 text-center text-sm ${
                msgType === "success" ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {msg}
            </p>
          )}

          <p className="text-slate-400 text-center mt-6 text-sm">
            Already registered?{" "}
            <Link to="/login" className="text-[#E8A33D] hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}