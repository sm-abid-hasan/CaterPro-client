"use client";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const COLORS = ["#2F7561", "#EBAA12", "#C23B2E", "#4F9380", "#A87106", "#7DB3A1", "#82251C"];

export function RevenueChart({ data }) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#DCE4DF" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickLine={false} axisLine={false} fontSize={12} width={48} tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : v)} />
          <Tooltip formatter={(v) => [`BDT ${Number(v).toLocaleString()}`, "Revenue"]} cursor={{ fill: "#EEF5F2" }} />
          <Bar dataKey="revenue" fill="#2F7561" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StatusPie({ data }) {
  const items = (data || []).map((d) => ({ name: d.status, value: d.count }));
  if (!items.length) return <p className="py-16 text-center text-sm text-ink-soft">No bookings yet.</p>;
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={items} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={2}>
            {items.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HorizontalBars({ data, dataKey = "bookings", nameKey = "name", color = "#EBAA12", label = "Bookings" }) {
  if (!data?.length) return <p className="py-16 text-center text-sm text-ink-soft">No data yet.</p>;
  return (
    <div style={{ height: Math.max(data.length * 44 + 24, 160) }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#DCE4DF" />
          <XAxis type="number" allowDecimals={false} fontSize={12} tickLine={false} axisLine={false} />
          <YAxis type="category" dataKey={nameKey} width={120} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => (v?.length > 16 ? `${v.slice(0, 15)}...` : v)} />
          <Tooltip formatter={(v) => [v, label]} cursor={{ fill: "#EEF5F2" }} />
          <Bar dataKey={dataKey} fill={color} radius={[0, 6, 6, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ChartCard({ title, children }) {
  return (
    <section className="card p-5">
      <h2 className="mb-3 text-base font-bold">{title}</h2>
      {children}
    </section>
  );
}
