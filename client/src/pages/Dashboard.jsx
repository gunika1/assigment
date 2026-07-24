import React, { useEffect, useState } from "react";
import { Users, Search, Plus, Pencil, Trash2, Inbox } from "lucide-react";
import API from "../api";

const STATUS_ORDER = ["New", "Contacted", "Qualified", "Won", "Lost"];

// Kept in sync with Leads.jsx / Analytics.jsx so every screen matches.
const STATUS_STYLES = {
  New: { dot: "bg-slate-400", pill: "bg-slate-100 text-slate-700", hex: "#94a3b8" },
  Contacted: { dot: "bg-sky-500", pill: "bg-sky-100 text-sky-700", hex: "#0ea5e9" },
  Qualified: { dot: "bg-violet-500", pill: "bg-violet-100 text-violet-700", hex: "#8b5cf6" },
  Won: { dot: "bg-emerald-500", pill: "bg-emerald-100 text-emerald-700", hex: "#10b981" },
  Lost: { dot: "bg-rose-500", pill: "bg-rose-100 text-rose-700", hex: "#f43f5e" },
};

// Small dependency-free donut chart — takes {label, value, color}[]
const DonutChart = ({ data, size = 168, thickness = 22 }) => {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;

  let offsetSoFar = 0;
  const segments = data
    .filter((d) => d.value > 0)
    .map((d) => {
      const fraction = d.value / total;
      const dash = fraction * circumference;
      const segment = {
        ...d,
        dashArray: `${dash} ${circumference - dash}`,
        dashOffset: -offsetSoFar,
      };
      offsetSoFar += dash;
      return segment;
    });

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#F1F2F6"
        strokeWidth={thickness}
      />
      {segments.map((s) => (
        <circle
          key={s.label}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={s.color}
          strokeWidth={thickness}
          strokeDasharray={s.dashArray}
          strokeDashoffset={s.dashOffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          strokeLinecap="butt"
        />
      ))}
      <text
        x="50%"
        y="47%"
        textAnchor="middle"
        className="fill-slate-800"
        style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 30 }}
      >
        {total}
      </text>
      <text
        x="50%"
        y="63%"
        textAnchor="middle"
        className="fill-slate-400"
        style={{ fontFamily: "Inter, sans-serif", fontSize: 11 }}
      >
        LEADS
      </text>
    </svg>
  );
};

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
  });

  // Load the same fonts used across Leads/Analytics/Sidebar/Navbar/Settings.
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

  // ======================
  // FETCH LEADS
  // ======================
  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await API.get("/leads");
      setLeads(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log("Fetch Error", error);
      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // ======================
  // INPUT CHANGE
  // ======================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ======================
  // SEARCH
  // ======================
  const filteredLeads = leads.filter((lead) => {
    const name = lead.name || lead.leadName || "";
    const q = search.toLowerCase();
    return (
      name.toLowerCase().includes(q) ||
      lead.email?.toLowerCase().includes(q) ||
      lead.company?.toLowerCase().includes(q)
    );
  });

  // ======================
  // SAVE LEAD
  // ======================
  const saveLead = async () => {
    try {
      if (editingId) {
        await API.put(`/leads/${editingId}`, form);
        setMessage("Lead updated");
      } else {
        await API.post("/leads", form);
        setMessage("Lead added");
      }

      setForm({ name: "", email: "", phone: "", company: "", status: "New" });
      setEditingId(null);
      await fetchLeads();
      setTimeout(() => setMessage(""), 2000);
    } catch (error) {
      console.log("Save Lead Error", error);
    }
  };

  // ======================
  // DELETE LEAD
  // ======================
  const deleteLead = async (id) => {
    try {
      await API.delete(`/leads/${id}`);
      setLeads((prev) => prev.filter((item) => item._id !== id));
      setMessage("Lead deleted");
      setTimeout(() => setMessage(""), 2000);
    } catch (error) {
      console.log("Delete Error", error);
    }
  };

  // ======================
  // EDIT LEAD
  // ======================
  const editLead = (lead) => {
    setForm({
      name: lead.name || lead.leadName || "",
      email: lead.email || "",
      phone: lead.phone || "",
      company: lead.company || "",
      status: lead.status || "New",
    });
    setEditingId(lead._id);
  };

  // ======================
  // CANCEL EDIT
  // ======================
  const cancelEdit = () => {
    setForm({ name: "", email: "", phone: "", company: "", status: "New" });
    setEditingId(null);
  };

  const counts = STATUS_ORDER.reduce((acc, s) => {
    acc[s] = leads.filter((l) => l.status === s).length;
    return acc;
  }, {});
  const total = leads.length || 1;

  return (
    <div
      className="min-h-screen bg-[#F5F6FA]"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* ================= HEADER ================= */}
      <div className="bg-[#12172B]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div className="flex items-center gap-4">
            <div className="bg-[#E8A33D] text-[#12172B] p-3 rounded-2xl">
              <Users size={26} />
            </div>
            <div>
              <h1
                className="text-2xl font-semibold text-white tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                LeadFlow
              </h1>
              <p className="text-slate-400 text-sm mt-0.5">
                Your sales pipeline, at a glance
              </p>
            </div>
          </div>

          {/* SEARCH */}
          <div className="flex items-center bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 w-full md:w-80 focus-within:ring-2 focus-within:ring-[#E8A33D]/60">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search name, email, company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ml-3 w-full bg-transparent outline-none text-white placeholder:text-slate-400 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-6 pb-10">
        {/* ================= PIPELINE CHART ================= */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2
              className="text-lg font-semibold text-slate-800"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Pipeline
            </h2>
            <span className="text-sm text-slate-500">by status</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8">
            <DonutChart
              data={STATUS_ORDER.map((status) => ({
                label: status,
                value: counts[status],
                color: STATUS_STYLES[status].hex,
              }))}
            />

            <div className="grid grid-cols-2 sm:grid-cols-1 gap-x-6 gap-y-3 w-full sm:w-auto flex-1">
              {STATUS_ORDER.map((status) => {
                const pct = Math.round((counts[status] / total) * 100);
                return (
                  <div key={status} className="flex items-center gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${STATUS_STYLES[status].dot}`}
                    />
                    <span className="text-sm text-slate-600 w-24 shrink-0">
                      {status}
                    </span>
                    <div className="hidden sm:block flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={STATUS_STYLES[status].dot}
                        style={{ width: `${pct}%`, height: "100%" }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-slate-800 w-14 text-right shrink-0">
                      {counts[status]}
                      <span className="text-xs font-normal text-slate-400"> ({pct}%)</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= ADD LEAD CARD ================= */}
        <div className="bg-white rounded-2xl shadow-md mb-6 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2
              className="text-lg font-semibold text-slate-800"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {editingId ? "Update lead" : "Add a lead"}
            </h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <label className="text-sm text-slate-600">
                Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Cooper"
                  className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#E8A33D]/60 text-sm"
                />
              </label>

              <label className="text-sm text-slate-600">
                Email
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                  className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#E8A33D]/60 text-sm font-mono"
                />
              </label>

              <label className="text-sm text-slate-600">
                Phone
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#E8A33D]/60 text-sm font-mono"
                />
              </label>

              <label className="text-sm text-slate-600">
                Company
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Acme Inc."
                  className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#E8A33D]/60 text-sm"
                />
              </label>

              <label className="text-sm text-slate-600">
                Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none text-sm bg-white"
                >
                  {STATUS_ORDER.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex items-center gap-3 mt-5">
              <button
                onClick={saveLead}
                className="bg-[#E8A33D] hover:bg-[#d99529] text-[#12172B] px-6 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition"
              >
                <Plus size={16} />
                {editingId ? "Save changes" : "Add lead"}
              </button>

              {editingId && (
                <button
                  onClick={cancelEdit}
                  className="px-6 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
              )}

              {message && (
                <p className="text-emerald-600 text-sm font-medium ml-1">{message}</p>
              )}
            </div>
          </div>
        </div>

        {/* ================= LEADS TABLE ================= */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2
              className="text-lg font-semibold text-slate-800"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              All leads
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Full pipeline, newest activity first
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  {["Name", "Email", "Phone", "Company", "Status", "Action"].map(
                    (col) => (
                      <th
                        key={col}
                        className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide"
                      >
                        {col}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="text-center py-14 text-slate-400 text-sm">
                      Loading leads...
                    </td>
                  </tr>
                ) : filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-14">
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                        <Inbox size={28} />
                        <p className="text-sm">
                          {leads.length === 0
                            ? "No leads yet — add your first one above."
                            : "No leads match that search."}
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr
                      key={lead._id}
                      className="border-t border-slate-100 hover:bg-slate-50 transition"
                    >
                      <td className="px-6 py-4 font-medium text-slate-800 text-sm">
                        {lead.name || lead.leadName || "No name"}
                      </td>
                      <td className="px-6 py-4 text-slate-600 text-sm font-mono">
                        {lead.email}
                      </td>
                      <td className="px-6 py-4 text-slate-600 text-sm font-mono">
                        {lead.phone}
                      </td>
                      <td className="px-6 py-4 text-slate-600 text-sm">
                        {lead.company}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            STATUS_STYLES[lead.status]?.pill ||
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => editLead(lead)}
                            aria-label="Edit lead"
                            className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-[#E8A33D]/20 hover:text-[#12172B] transition"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => deleteLead(lead._id)}
                            aria-label="Delete lead"
                            className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-rose-100 hover:text-rose-600 transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;