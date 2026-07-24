import { useEffect, useState } from "react";
import { Users, Target, CheckCircle, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import API from "../api";

export default function Analytics() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    try {
      const res = await API.get("/leads");
      setLeads(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Load the same fonts Dashboard.jsx / Leads.jsx use, so all three match.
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

  const totalLeads = leads.length;

  // NOTE: Dashboard/Leads use "Won" as the closed-won status, not "Converted" —
  // matched that here too, otherwise this always reads 0 regardless of data.
  const converted = leads.filter((lead) => lead.status === "Won").length;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const conversionRate = totalLeads
    ? Math.round((converted / totalLeads) * 100)
    : 0;

  // Placeholder trend until a real time-series endpoint exists.
  const data = [
    { name: "Jan", leads: 20 },
    { name: "Feb", leads: 45 },
    { name: "Mar", leads: 70 },
    { name: "Apr", leads: 90 },
    { name: "May", leads: 120 },
  ];

  return (
    <div
      className="p-6 lg:p-8 min-h-screen bg-[#F5F6FA]"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      <h1
        className="text-2xl font-semibold text-slate-800 tracking-tight"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Analytics
      </h1>
      <p className="text-slate-500 text-sm mt-1 mb-6">
        Track your CRM performance
      </p>

      {/* ======================= STAT CARDS ======================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card title="Total leads" value={totalLeads} icon={Users} />
        <Card title="New leads" value={newLeads} icon={Target} />
        <Card title="Converted" value={converted} icon={CheckCircle} />
        <Card
          title="Conversion rate"
          value={`${conversionRate}%`}
          icon={TrendingUp}
          highlight
        />
      </div>

      {/* ======================= TREND CHART ======================= */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-lg font-semibold text-slate-800"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Lead growth
          </h2>
          <span className="text-sm text-slate-500">last 5 months</span>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid stroke="#EEF0F4" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                axisLine={{ stroke: "#EEF0F4" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #EEF0F4",
                  fontSize: 13,
                  fontFamily: "Inter, sans-serif",
                }}
                labelStyle={{ color: "#12172B", fontWeight: 600 }}
              />
              <Line
                type="monotone"
                dataKey="leads"
                stroke="#E8A33D"
                strokeWidth={3}
                dot={{ fill: "#E8A33D", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value, icon: Icon, highlight = false }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
          highlight
            ? "bg-[#E8A33D] text-[#12172B]"
            : "bg-[#12172B]/5 text-[#12172B]"
        }`}
      >
        <Icon size={22} />
      </div>
      <p className="text-slate-500 text-sm">{title}</p>
      <h2
        className="text-3xl font-semibold text-slate-800 mt-1"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {value}
      </h2>
    </div>
  );
}