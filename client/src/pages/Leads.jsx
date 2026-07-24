import { useEffect, useState } from "react";
import { Plus, Search, Trash2, Inbox } from "lucide-react";
import API from "../api";

// Kept in sync with Dashboard.jsx so both screens read as one product.
const STATUS_STYLES = {
  New: { pill: "bg-slate-100 text-slate-700" },
  Contacted: { pill: "bg-sky-100 text-sky-700" },
  Qualified: { pill: "bg-violet-100 text-violet-700" },
  Won: { pill: "bg-emerald-100 text-emerald-700" },
  Lost: { pill: "bg-rose-100 text-rose-700" },
};
const STATUS_ORDER = ["New", "Contacted", "Qualified", "Won", "Lost"];

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
  });

  const [search, setSearch] = useState("");

  // Load the same fonts Dashboard.jsx uses, so the pair looks like one app.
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

  // Get Leads
  const fetchLeads = async () => {
    try {
      const res = await API.get("/leads");
      setLeads(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Add Lead
  const addLead = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await API.post("/leads", form);
      setLeads([...leads, res.data]);
      setForm({ name: "", email: "", phone: "", company: "", status: "New" });
    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  };

  // Delete Lead
  const deleteLead = async (id) => {
    try {
      await API.delete(`/leads/${id}`);
      setLeads(leads.filter((lead) => lead._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const filteredLeads = leads.filter((lead) =>
    lead.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="p-6 lg:p-8 min-h-screen bg-[#F5F6FA]"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      <h1
        className="text-2xl font-semibold text-slate-800 tracking-tight"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Leads
      </h1>
      <p className="text-slate-500 text-sm mt-1 mb-6">
        Manage your customer leads
      </p>

      {/* ======================= ADD LEAD FORM ======================= */}
      <form
        onSubmit={addLead}
        className="bg-white rounded-2xl shadow-md p-6 grid md:grid-cols-6 gap-4 mb-6"
      >
        <label className="text-sm text-slate-600 md:col-span-1">
          Name
          <input
            placeholder="Jane Cooper"
            value={form.name}
            required
            className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#E8A33D]/60 text-sm"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>

        <label className="text-sm text-slate-600 md:col-span-1">
          Email
          <input
            placeholder="jane@company.com"
            value={form.email}
            type="email"
            className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#E8A33D]/60 text-sm font-mono"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>

        <label className="text-sm text-slate-600 md:col-span-1">
          Phone
          <input
            placeholder="+91 98765 43210"
            value={form.phone}
            className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#E8A33D]/60 text-sm font-mono"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </label>

        <label className="text-sm text-slate-600 md:col-span-1">
          Company
          <input
            placeholder="Acme Inc."
            value={form.company}
            className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#E8A33D]/60 text-sm"
            onChange={(e) => setForm({ ...form, company: e.target.value })}
          />
        </label>

        <label className="text-sm text-slate-600 md:col-span-1">
          Status
          <select
            value={form.status}
            className="mt-1 w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none text-sm bg-white"
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            {STATUS_ORDER.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>

        <div className="md:col-span-1 flex items-end">
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-[#E8A33D] hover:bg-[#d99529] disabled:opacity-60 text-[#12172B] rounded-xl py-2.5 flex items-center justify-center gap-2 font-semibold text-sm transition"
          >
            <Plus size={16} />
            {saving ? "Adding..." : "Add lead"}
          </button>
        </div>
      </form>

      {/* ======================= LEADS TABLE ======================= */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 mb-5 focus-within:ring-2 focus-within:ring-[#E8A33D]/60">
          <Search size={18} className="text-slate-400" />
          <input
            placeholder="Search by name..."
            className="bg-transparent py-2.5 outline-none w-full text-sm"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="text-center py-14 text-slate-400 text-sm">
            Loading leads...
          </p>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                {["Name", "Email", "Company", "Status", "Action"].map((col) => (
                  <th
                    key={col}
                    className={`p-3 text-xs font-semibold text-slate-500 uppercase tracking-wide ${
                      col === "Action" ? "text-center" : "text-left"
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-14">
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
                    <td className="p-3 font-medium text-slate-800 text-sm">
                      {lead.name}
                    </td>
                    <td className="p-3 text-slate-600 text-sm font-mono">
                      {lead.email}
                    </td>
                    <td className="p-3 text-slate-600 text-sm">
                      {lead.company}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          STATUS_STYLES[lead.status]?.pill ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => deleteLead(lead._id)}
                        aria-label="Delete lead"
                        className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-rose-100 hover:text-rose-600 transition inline-flex"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}