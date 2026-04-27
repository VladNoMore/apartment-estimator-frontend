import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const sectorData = [
  { sector: "Centru", price: 1840, listings: 2845 },
  { sector: "Buiucani", price: 1720, listings: 2412 },
  { sector: "Botanica", price: 1660, listings: 2988 },
  { sector: "Râșcani", price: 1540, listings: 2116 },
  { sector: "Ciocana", price: 1420, listings: 2126 },
];

const trendData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  price: 1640 + Math.round(Math.sin(i / 4) * 20 + i * 1.5),
}));

const ranges = ["7 days", "30 days", "90 days", "All time"] as const;

export default function DashboardPage() {
  const [range, setRange] = useState<(typeof ranges)[number]>("30 days");

  return (
    <div className="max-w-7xl mx-auto px-8 py-8 pb-12">
      <div className="flex justify-between items-end mb-7">
        <div>
          <h1 className="text-3xl font-bold mb-1">Market analytics</h1>
          <p className="text-slate-500 text-sm">
            Aggregated statistics computed over the latest scraped listings.
          </p>
        </div>
        <div className="flex gap-2">
          {ranges.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3.5 py-1.5 rounded-full text-sm border ${
                range === r
                  ? "bg-brand-800 text-white border-brand-800"
                  : "bg-white text-slate-600 border-slate-300 hover:border-slate-400"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <Kpi label="Median price / m²" value="1 720 €" delta="+2.4% vs last month" up />
        <Kpi label="Active listings" value="12 487" delta="-6.1% vs last month" />
        <Kpi label="Average surface" value="61.3 m²" delta="+0.4 m²" up />
        <Kpi label="New listings / day" value="182" delta="+14 vs last month" up />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-semibold">Median price per square metre by city sector</h3>
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-brand-600 inline-block" />
            EUR / m²
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={sectorData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="sector" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="price" fill="#2563eb" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-[1.5fr_1fr] gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Price trend (last 30 days)</h3>
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-brand-600 inline-block" />
              EUR / m²
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} domain={["dataMin - 20", "dataMax + 20"]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#2563eb"
                strokeWidth={2.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="font-semibold mb-3.5">Listings per sector</h3>
          {sectorData.map((s, i) => (
            <div
              key={s.sector}
              className={`flex justify-between items-center py-2.5 text-sm ${
                i < sectorData.length - 1 ? "border-b border-slate-100" : ""
              }`}
            >
              <span className="font-medium text-slate-900">{s.sector}</span>
              <span className="text-slate-500">{s.listings.toLocaleString("fr-FR")} listings</span>
              <span className="font-semibold text-brand-800">{s.price} €/m²</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface KpiProps {
  label: string;
  value: string;
  delta: string;
  up?: boolean;
}
const Kpi = ({ label, value, delta, up }: KpiProps) => (
  <div className="bg-white border border-slate-200 rounded-xl p-5">
    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">{label}</div>
    <div className="text-2xl font-bold">{value}</div>
    <div className={`text-xs mt-1 font-medium ${up ? "text-green-600" : "text-red-600"}`}>
      {up ? "▲" : "▼"} {delta}
    </div>
  </div>
);
