import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ---------------- DATA ---------------- */

const stats = [
  { label: "Users", value: "12.4k", delta: "+8.2%" },
  { label: "Revenue", value: "₹4.2L", delta: "+12.5%" },
  { label: "Orders", value: "1,284", delta: "-3.1%" },
  { label: "Conversion", value: "3.4%", delta: "+1.2%" },
];

const chartData = [
  { month: "Jan", users: 400, revenue: 240 },
  { month: "Feb", users: 320, revenue: 180 },
  { month: "Mar", users: 520, revenue: 310 },
  { month: "Apr", users: 480, revenue: 390 },
  { month: "May", users: 610, revenue: 450 },
  { month: "Jun", users: 680, revenue: 520 },
];

const initialUsers = [
  { id: 1, name: "Aatif", email: "aatif@gmail.com", role: "Admin", status: "Active" },
  { id: 2, name: "Rahul", email: "rahul@gmail.com", role: "User", status: "Inactive" },
  { id: 3, name: "Sneha", email: "sneha@gmail.com", role: "Editor", status: "Active" },
  { id: 4, name: "Karthik", email: "karthik@gmail.com", role: "User", status: "Active" },
];

/* ---------------- UI PARTS ---------------- */

const Sidebar = ({ dark }) => (
  <aside className={`hidden md:flex w-64 flex-col border-r ${dark ? "bg-slate-900 border-slate-700" : "bg-white"}`}>
    <div className={`h-16 px-6 flex items-center font-bold text-xl ${dark ? "text-indigo-400" : "text-indigo-600"}`}>
      Pulse
    </div>
    <nav className={`px-4 space-y-1 text-sm ${dark ? "text-slate-300" : "text-slate-600"}`}>
      {["Dashboard", "Analytics", "Users", "Settings"].map((item) => (
        <div
          key={item}
          className={`px-3 py-2 rounded-lg cursor-pointer ${
            item === "Dashboard"
              ? dark
                ? "bg-slate-800 text-white"
                : "bg-slate-100 text-slate-900"
              : "hover:bg-slate-200 dark:hover:bg-slate-800"
          }`}
        >
          {item}
        </div>
      ))}
    </nav>
  </aside>
);

const Topbar = ({ dark, toggle }) => (
  <header className={`h-16 border-b ${dark ? "bg-slate-900 border-slate-700" : "bg-white"}`}>
    <div className="max-w-7xl mx-auto h-full px-6 flex justify-between items-center">
      <h1 className={`text-lg font-semibold ${dark ? "text-white" : "text-slate-800"}`}>
        Analytics Dashboard
      </h1>

      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className={`px-3 py-1 rounded-md text-sm ${
            dark ? "bg-slate-800 text-white" : "bg-slate-100"
          }`}
        >
          {dark ? "🌙 Dark" : "☀️ Light"}
        </button>
        <div className="w-9 h-9 rounded-full bg-indigo-500 text-white flex items-center justify-center font-medium">
          A
        </div>
      </div>
    </div>
  </header>
);

const StatCard = ({ label, value, delta, dark }) => {
  const positive = delta.startsWith("+");
  return (
    <div className={`rounded-2xl p-6 shadow-sm transition ${dark ? "bg-slate-900 text-white" : "bg-white"}`}>
      <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>{label}</p>
      <div className="mt-3 flex items-end justify-between">
        <h2 className="text-3xl font-semibold">{value}</h2>
        <span className={`text-sm font-medium ${positive ? "text-green-500" : "text-red-500"}`}>
          {positive ? "▲" : "▼"} {delta}
        </span>
      </div>
    </div>
  );
};

const Card = ({ title, children, dark, actions }) => (
  <div className={`rounded-2xl p-6 shadow-sm ${dark ? "bg-slate-900" : "bg-white"}`}>
    <div className="flex justify-between items-center mb-4">
      <p className={`text-sm font-medium ${dark ? "text-slate-400" : "text-slate-500"}`}>{title}</p>
      {actions}
    </div>
    {children}
  </div>
);

/* ---------------- MAIN ---------------- */

export default function Dashboard() {
  const [dark, setDark] = useState(() => localStorage.getItem("dark") === "true");
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    localStorage.setItem("dark", dark);
  }, [dark]);

  const filteredUsers = useMemo(() => {
    return initialUsers
      .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => (sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
  }, [search, sortAsc]);

  return (
    <div className={`flex min-h-screen ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
      <Sidebar dark={dark} />

      <div className="flex-1 flex flex-col">
        <Topbar dark={dark} toggle={() => setDark(!dark)} />

        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-12">

            {/* KPIs */}
            <section>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {stats.map((s, i) => (
                  <StatCard key={i} {...s} dark={dark} />
                ))}
              </div>
            </section>

            {/* Charts */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card title="User Growth" dark={dark}>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={chartData}>
                    <XAxis dataKey="month" stroke={dark ? "#ccc" : "#555"} />
                    <YAxis stroke={dark ? "#ccc" : "#555"} />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              <Card title="Revenue" dark={dark}>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={chartData}>
                    <XAxis dataKey="month" stroke={dark ? "#ccc" : "#555"} />
                    <YAxis stroke={dark ? "#ccc" : "#555"} />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#22c55e" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </section>

            {/* Users Table */}
            <section>
              <Card
                title="Users"
                dark={dark}
                actions={
                  <div className="flex gap-2">
                    <input
                      placeholder="Search user..."
                      className={`px-3 py-1 text-sm rounded-md outline-none ${
                        dark ? "bg-slate-800 text-white" : "bg-slate-100"
                      }`}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    <button
                      onClick={() => setSortAsc(!sortAsc)}
                      className="px-3 py-1 text-sm rounded-md bg-indigo-500 text-white"
                    >
                      Sort
                    </button>
                  </div>
                }
              >
                <table className="w-full text-sm">
                  <thead>
                    <tr className={`border-b ${dark ? "border-slate-700 text-slate-400" : "text-slate-500"}`}>
                      <th className="py-2 text-left">Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="border-b last:border-none">
                        <td className="py-3 font-medium">{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.role}</td>
                        <td>
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              u.status === "Active"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}
