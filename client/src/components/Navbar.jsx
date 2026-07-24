import React, { useState } from "react";
import { Menu, Bell, Search, UserCircle, LogOut, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ setOpen }) => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header
      className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-6 sticky top-0 z-30"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setOpen(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2
            className="text-lg font-semibold text-slate-800"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Dashboard
          </h2>
          <p className="text-sm text-slate-500 hidden sm:block">
            Welcome back, manage your leads
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center bg-slate-100 px-4 py-2.5 rounded-xl focus-within:ring-2 focus-within:ring-[#E8A33D]/60">
          <Search size={18} className="text-slate-400" />
          <input
            placeholder="Search..."
            className="bg-transparent outline-none ml-3 w-40 text-sm"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-600">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#E8A33D] rounded-full" />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-[#12172B] text-[#E8A33D] flex items-center justify-center">
              <UserCircle size={22} />
            </div>

            <div className="hidden md:block text-left">
              <h3 className="text-sm font-semibold text-slate-800 leading-none">
                {user?.name || "Admin"}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {user?.role || "Manager"}
              </p>
            </div>
          </button>

          {/* Dropdown */}
          {showMenu && (
            <div className="absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-lg border border-slate-100 p-2">
              <button
                onClick={() => navigate("/settings")}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 text-sm text-slate-700"
              >
                <Settings size={17} />
                Settings
              </button>

              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-rose-600 hover:bg-rose-50 text-sm"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;