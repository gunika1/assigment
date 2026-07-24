import { useEffect, useState } from "react";
import { User, Mail, Lock, Save } from "lucide-react";
import API from "../api";

export default function Settings() {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("success"); // "success" | "error"
  const [saving, setSaving] = useState(false);

  // Load the same fonts used across Dashboard/Leads/Analytics/Sidebar/Navbar.
  useEffect(() => {
    const id = "leadflow-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  // Get Profile
  const getProfile = async () => {
    try {
      const res = await API.get("/users/profile");
      setUser({ name: res.data.name, email: res.data.email, password: "" });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  // Update Profile
  const updateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await API.put("/users/profile", user);
      setMsg("Profile updated");
      setMsgType("success");
      setUser({ ...user, password: "" });
      localStorage.setItem("user", JSON.stringify(res.data.user));
    } catch (err) {
      console.log(err);
      setMsg("Update failed — please try again");
      setMsgType("error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="p-6 lg:p-8 min-h-screen bg-[#F5F6FA]"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      <h1
        className="text-2xl font-semibold text-slate-800 tracking-tight"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Settings
      </h1>
      <p className="text-slate-500 text-sm mt-1 mb-6">
        Manage your account settings
      </p>

      <form
        onSubmit={updateProfile}
        className="bg-white rounded-2xl shadow-md p-8 max-w-xl space-y-5"
      >
        <label className="block text-sm text-slate-600">
          Name
          <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 mt-1 focus-within:ring-2 focus-within:ring-[#E8A33D]/60">
            <User size={18} className="text-slate-400 shrink-0" />
            <input
              className="w-full py-3 outline-none text-sm bg-transparent"
              placeholder="Jane Cooper"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
          </div>
        </label>

        <label className="block text-sm text-slate-600">
          Email
          <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 mt-1 focus-within:ring-2 focus-within:ring-[#E8A33D]/60">
            <Mail size={18} className="text-slate-400 shrink-0" />
            <input
              className="w-full py-3 outline-none text-sm bg-transparent font-mono"
              placeholder="jane@company.com"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>
        </label>

        <label className="block text-sm text-slate-600">
          New password
          <div className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 mt-1 focus-within:ring-2 focus-within:ring-[#E8A33D]/60">
            <Lock size={18} className="text-slate-400 shrink-0" />
            <input
              type="password"
              className="w-full py-3 outline-none text-sm bg-transparent"
              placeholder="Leave blank to keep current password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
          </div>
        </label>

        <div className="flex items-center gap-4 pt-1">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#E8A33D] hover:bg-[#d99529] disabled:opacity-60 text-[#12172B] px-6 py-3 rounded-xl flex items-center gap-2 font-semibold text-sm transition"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save changes"}
          </button>

          {msg && (
            <p
              className={`text-sm font-medium ${
                msgType === "success" ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {msg}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}