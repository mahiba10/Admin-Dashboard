import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

// ── DATA ──────────────────────────────────────────────────────────────────────
const revenueData = [
  { month: "Jan", revenue: 4200, users: 240 },
  { month: "Feb", revenue: 5800, users: 310 },
  { month: "Mar", revenue: 4900, users: 280 },
  { month: "Apr", revenue: 7200, users: 420 },
  { month: "May", revenue: 6100, users: 380 },
  { month: "Jun", revenue: 8900, users: 510 },
  { month: "Jul", revenue: 9400, users: 560 },
  { month: "Aug", revenue: 8200, users: 490 },
];

const activityData = [
  { day: "Mon", actions: 45 },
  { day: "Tue", actions: 72 },
  { day: "Wed", actions: 38 },
  { day: "Thu", actions: 91 },
  { day: "Fri", actions: 64 },
  { day: "Sat", actions: 28 },
  { day: "Sun", actions: 19 },
];

const pieData = [
  { name: "Direct", value: 400 },
  { name: "Social", value: 300 },
  { name: "Email", value: 200 },
  { name: "Other", value: 100 },
];
const PIE_COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444"];

const USERS_DATA = [
  { id: 1, name: "Alex Johnson", email: "alex.j@uni.edu", role: "Admin", status: "Active", avatar: "AJ", joined: "Jan 12, 2024" },
  { id: 2, name: "Maria Garcia", email: "m.garcia@uni.edu", role: "Editor", status: "Active", avatar: "MG", joined: "Feb 3, 2024" },
  { id: 3, name: "Tyler Brooks", email: "tyler.b@uni.edu", role: "Viewer", status: "Inactive", avatar: "TB", joined: "Feb 18, 2024" },
  { id: 4, name: "Priya Sharma", email: "priya.s@uni.edu", role: "Editor", status: "Active", avatar: "PS", joined: "Mar 5, 2024" },
  { id: 5, name: "James Lee", email: "j.lee@uni.edu", role: "Viewer", status: "Active", avatar: "JL", joined: "Mar 22, 2024" },
  { id: 6, name: "Sofia Russo", email: "s.russo@uni.edu", role: "Admin", status: "Active", avatar: "SR", joined: "Apr 8, 2024" },
  { id: 7, name: "Marcus White", email: "m.white@uni.edu", role: "Viewer", status: "Inactive", avatar: "MW", joined: "Apr 15, 2024" },
  { id: 8, name: "Lily Chen", email: "lily.c@uni.edu", role: "Editor", status: "Active", avatar: "LC", joined: "May 1, 2024" },
];

const PRODUCTS_DATA = [
  { id: 1, name: "Pro Analytics Plan", price: 49.99, stock: 999, category: "Subscription", status: "Active", sales: 1204, emoji: "📊" },
  { id: 2, name: "Team Collaboration Kit", price: 89.99, stock: 0, category: "Bundle", status: "Out of Stock", sales: 874, emoji: "🤝" },
  { id: 3, name: "Data Export Module", price: 19.99, stock: 45, category: "Add-on", status: "Active", sales: 2341, emoji: "📦" },
  { id: 4, name: "Custom Reports Builder", price: 34.99, stock: 12, category: "Tool", status: "Low Stock", sales: 567, emoji: "🔧" },
  { id: 5, name: "API Access Token", price: 9.99, stock: 999, category: "Subscription", status: "Active", sales: 4102, emoji: "🔑" },
  { id: 6, name: "White-label License", price: 199.99, stock: 3, category: "License", status: "Low Stock", sales: 89, emoji: "🏷️" },
];

const RECENT_ACTIVITY = [
  { user: "Alex Johnson", action: "Created new report", time: "2 min ago", type: "create" },
  { user: "Maria Garcia", action: "Updated user permissions", time: "15 min ago", type: "update" },
  { user: "Priya Sharma", action: "Exported CSV data", time: "32 min ago", type: "export" },
  { user: "Tyler Brooks", action: "Logged in from new device", time: "1 hr ago", type: "login" },
  { user: "Sofia Russo", action: "Deleted old records", time: "3 hr ago", type: "delete" },
  { user: "James Lee", action: "Added 3 new products", time: "5 hr ago", type: "create" },
];

const AVATAR_COLORS = [
  "#6366f1", "#f59e0b", "#10b981", "#ef4444", "#3b82f6", "#8b5cf6", "#06b6d4", "#ec4899"
];

// ── HELPERS ───────────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, change, color }) {
  const isPos = change >= 0;
  return (
    <div style={{ background: "#fff", borderRadius: 16, padding: "20px 24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9", display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</span>
        <span style={{ fontSize: 22, background: color + "18", borderRadius: 10, padding: "6px 8px", lineHeight: 1 }}>{icon}</span>
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: "#1e293b", lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 13, color: isPos ? "#10b981" : "#ef4444", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
        <span>{isPos ? "▲" : "▼"}</span>
        <span>{Math.abs(change)}% vs last month</span>
      </div>
    </div>
  );
}

function Badge({ label, color, bg }) {
  return (
    <span style={{ background: bg, color: color, borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 700, letterSpacing: "0.03em" }}>{label}</span>
  );
}

function statusBadge(status) {
  const map = {
    "Active": { color: "#059669", bg: "#d1fae5" },
    "Inactive": { color: "#dc2626", bg: "#fee2e2" },
    "Out of Stock": { color: "#dc2626", bg: "#fee2e2" },
    "Low Stock": { color: "#d97706", bg: "#fef3c7" },
  };
  const s = map[status] || { color: "#64748b", bg: "#f1f5f9" };
  return <Badge label={status} {...s} />;
}

function roleBadge(role) {
  const map = {
    "Admin": { color: "#7c3aed", bg: "#ede9fe" },
    "Editor": { color: "#0369a1", bg: "#e0f2fe" },
    "Viewer": { color: "#64748b", bg: "#f1f5f9" },
  };
  const s = map[role] || { color: "#64748b", bg: "#f1f5f9" };
  return <Badge label={role} {...s} />;
}

function Avatar({ initials, idx, size = 36 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: AVATAR_COLORS[idx % AVATAR_COLORS.length],
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", fontWeight: 800, fontSize: size * 0.35, flexShrink: 0,
      letterSpacing: "0.02em"
    }}>{initials}</div>
  );
}

// ── PAGES ─────────────────────────────────────────────────────────────────────
function DashboardPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {/* Greeting */}
      <div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#1e293b", margin: 0 }}>
          Good morning, Admin 👋
        </h1>
        <p style={{ color: "#94a3b8", marginTop: 4, fontSize: 14 }}>Here's what's happening today.</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <StatCard icon="👥" label="Total Users" value="12,483" change={8.2} color="#6366f1" />
        <StatCard icon="💰" label="Revenue" value="$94,210" change={12.5} color="#10b981" />
        <StatCard icon="🛒" label="Total Sales" value="3,842" change={-2.1} color="#f59e0b" />
        <StatCard icon="📈" label="Growth" value="23.4%" change={4.7} color="#3b82f6" />
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        {/* Revenue Chart */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <h3 style={{ margin: 0, fontWeight: 800, color: "#1e293b", fontSize: 16 }}>Revenue Overview</h3>
              <p style={{ margin: "3px 0 0", fontSize: 13, color: "#94a3b8" }}>Monthly revenue this year</p>
            </div>
            <span style={{ background: "#ede9fe", color: "#7c3aed", padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>2024</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: 13 }} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9" }}>
          <h3 style={{ margin: "0 0 4px", fontWeight: 800, color: "#1e293b", fontSize: 16 }}>Traffic Sources</h3>
          <p style={{ margin: "0 0 16px", fontSize: 13, color: "#94a3b8" }}>Where users come from</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: "none", fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginTop: 8 }}>
            {pieData.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: PIE_COLORS[i], display: "inline-block" }} />
                <span style={{ color: "#64748b" }}>{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Activity Chart */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9" }}>
          <h3 style={{ margin: "0 0 4px", fontWeight: 800, color: "#1e293b", fontSize: 16 }}>Weekly Activity</h3>
          <p style={{ margin: "0 0 16px", fontSize: 13, color: "#94a3b8" }}>Actions per day</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={activityData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "none", fontSize: 13 }} />
              <Bar dataKey="actions" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9" }}>
          <h3 style={{ margin: "0 0 16px", fontWeight: 800, color: "#1e293b", fontSize: 16 }}>Recent Activity</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {RECENT_ACTIVITY.map((a, i) => {
              const typeColors = { create: "#10b981", update: "#3b82f6", export: "#f59e0b", login: "#8b5cf6", delete: "#ef4444" };
              const typeIcons = { create: "✚", update: "✎", export: "↓", login: "→", delete: "✕" };
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: typeColors[a.type] + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: typeColors[a.type], fontWeight: 800, flexShrink: 0 }}>
                    {typeIcons[a.type]}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#1e293b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.user}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.action}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "#cbd5e1", flexShrink: 0 }}>{a.time}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function UsersPage() {
  const [users, setUsers] = useState(USERS_DATA);
  const [search, setSearch] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1e293b", margin: 0 }}>Users</h1>
          <p style={{ color: "#94a3b8", marginTop: 4, fontSize: 14 }}>{users.length} total users</p>
        </div>
        <button style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          + Add User
        </button>
      </div>

      {/* Search */}
      <div style={{ position: "relative" }}>
        <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: "#94a3b8" }}>🔍</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search users by name or email..."
          style={{ width: "100%", boxSizing: "border-box", padding: "11px 14px 11px 40px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", background: "#fff", color: "#1e293b" }}
        />
      </div>

      {/* Table */}
      <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                {["User", "Email", "Role", "Status", "Joined", "Actions"].map(h => (
                  <th key={h} style={{ padding: "13px 18px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap", borderBottom: "1.5px solid #f1f5f9" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr key={u.id} style={{ borderBottom: "1px solid #f8fafc", transition: "background 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <td style={{ padding: "14px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar initials={u.avatar} idx={i} />
                      <span style={{ fontWeight: 600, color: "#1e293b", fontSize: 14 }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "14px 18px", fontSize: 13, color: "#64748b" }}>{u.email}</td>
                  <td style={{ padding: "14px 18px" }}>{roleBadge(u.role)}</td>
                  <td style={{ padding: "14px 18px" }}>{statusBadge(u.status)}</td>
                  <td style={{ padding: "14px 18px", fontSize: 13, color: "#94a3b8" }}>{u.joined}</td>
                  <td style={{ padding: "14px 18px" }}>
                    {deleteConfirm === u.id ? (
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => handleDelete(u.id)} style={{ background: "#ef4444", color: "#fff", border: "none", borderRadius: 6, padding: "5px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Yes</button>
                        <button onClick={() => setDeleteConfirm(null)} style={{ background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: 6, padding: "5px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>No</button>
                      </div>
                    ) : (
                      <button onClick={() => setDeleteConfirm(u.id)} style={{ background: "#fee2e2", color: "#ef4444", border: "none", borderRadius: 7, padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ padding: 40, textAlign: "center", color: "#94a3b8", fontSize: 14 }}>No users found 😕</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ProductsPage() {
  const [products, setProducts] = useState(PRODUCTS_DATA);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const startEdit = (p) => { setEditId(p.id); setEditName(p.name); setEditPrice(p.price); };
  const saveEdit = () => {
    setProducts(prev => prev.map(p => p.id === editId ? { ...p, name: editName, price: parseFloat(editPrice) || p.price } : p));
    setEditId(null);
  };
  const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1e293b", margin: 0 }}>Products</h1>
          <p style={{ color: "#94a3b8", marginTop: 4, fontSize: 14 }}>{products.length} products available</p>
        </div>
        <button style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          + New Product
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 18 }}>
        {products.map((p, i) => (
          <div key={p.id} style={{ background: "#fff", borderRadius: 16, padding: 22, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ fontSize: 36, lineHeight: 1 }}>{p.emoji}</div>
              {statusBadge(p.status)}
            </div>

            {editId === p.id ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <input value={editName} onChange={e => setEditName(e.target.value)}
                  style={{ padding: "7px 10px", borderRadius: 8, border: "1.5px solid #6366f1", fontSize: 14, outline: "none", fontWeight: 600 }} />
                <input value={editPrice} onChange={e => setEditPrice(e.target.value)} type="number"
                  style={{ padding: "7px 10px", borderRadius: 8, border: "1.5px solid #6366f1", fontSize: 14, outline: "none", width: "100px" }} />
                <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
                  <button onClick={saveEdit} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 7, padding: "6px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Save</button>
                  <button onClick={() => setEditId(null)} style={{ background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: 7, padding: "6px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15, color: "#1e293b", lineHeight: 1.3 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{p.category}</div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#6366f1" }}>${p.price}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>
                    {p.stock === 999 ? "∞ in stock" : p.stock === 0 ? "Out of stock" : `${p.stock} left`}
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "#94a3b8", background: "#f8fafc", padding: "6px 10px", borderRadius: 8 }}>
                  🛒 {p.sales.toLocaleString()} total sales
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => startEdit(p)} style={{ flex: 1, background: "#ede9fe", color: "#7c3aed", border: "none", borderRadius: 8, padding: "8px 0", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                    ✎ Edit
                  </button>
                  <button onClick={() => deleteProduct(p.id)} style={{ flex: 1, background: "#fee2e2", color: "#ef4444", border: "none", borderRadius: 8, padding: "8px 0", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                    ✕ Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsPage() {
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@dashboard.dev");
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [toast, setToast] = useState(null);
  const [toggles, setToggles] = useState({ emailNotifs: true, pushNotifs: false, darkMode: false, twoFactor: true, weeklyReport: true });

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const saveProfile = () => {
    if (!name.trim()) { showToast("Name can't be empty!", "error"); return; }
    showToast("Profile updated! ✨");
  };

  const changePassword = () => {
    if (!currentPw || !newPw || !confirmPw) { showToast("Fill in all password fields", "error"); return; }
    if (newPw !== confirmPw) { showToast("Passwords don't match!", "error"); return; }
    if (newPw.length < 6) { showToast("Password too short (min 6 chars)", "error"); return; }
    setCurrentPw(""); setNewPw(""); setConfirmPw("");
    showToast("Password changed! 🔒");
  };

  const Toggle = ({ label, desc, k }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #f1f5f9" }}>
      <div>
        <div style={{ fontWeight: 600, color: "#1e293b", fontSize: 14 }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{desc}</div>}
      </div>
      <button onClick={() => setToggles(p => ({ ...p, [k]: !p[k] }))}
        style={{
          width: 46, height: 26, borderRadius: 13, border: "none", cursor: "pointer",
          background: toggles[k] ? "#6366f1" : "#e2e8f0", position: "relative", transition: "background 0.2s", flexShrink: 0
        }}>
        <span style={{
          position: "absolute", top: 3, left: toggles[k] ? 23 : 3,
          width: 20, height: 20, borderRadius: "50%", background: "#fff",
          boxShadow: "0 1px 4px rgba(0,0,0,0.2)", transition: "left 0.2s", display: "block"
        }} />
      </button>
    </div>
  );

  const inputStyle = { width: "100%", boxSizing: "border-box", padding: "10px 14px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", color: "#1e293b", background: "#fff", fontFamily: "inherit" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 700 }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 999,
          background: toast.type === "error" ? "#ef4444" : "#10b981",
          color: "#fff", padding: "12px 20px", borderRadius: 12, fontWeight: 700, fontSize: 14,
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)", animation: "slideIn 0.3s ease"
        }}>{toast.msg}</div>
      )}

      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1e293b", margin: 0 }}>Settings</h1>
        <p style={{ color: "#94a3b8", marginTop: 4, fontSize: 14 }}>Manage your account preferences</p>
      </div>

      {/* Profile */}
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9" }}>
        <h3 style={{ margin: "0 0 18px", fontWeight: 800, color: "#1e293b", fontSize: 16, display: "flex", alignItems: "center", gap: 8 }}>
          👤 Profile Info
        </h3>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <Avatar initials="AU" idx={0} size={60} />
          <div>
            <div style={{ fontWeight: 700, color: "#1e293b" }}>Profile Photo</div>
            <div style={{ fontSize: 12, color: "#94a3b8" }}>JPG, PNG up to 2MB</div>
            <button style={{ marginTop: 6, background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: 7, padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Upload Photo</button>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} />
          </div>
        </div>
        <button onClick={saveProfile} style={{ marginTop: 16, background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "10px 22px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          Save Changes
        </button>
      </div>

      {/* Password */}
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9" }}>
        <h3 style={{ margin: "0 0 18px", fontWeight: 800, color: "#1e293b", fontSize: 16 }}>🔒 Change Password</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[["Current Password", currentPw, setCurrentPw], ["New Password", newPw, setNewPw], ["Confirm New Password", confirmPw, setConfirmPw]].map(([label, val, setter]) => (
            <div key={label}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</label>
              <input type="password" value={val} onChange={e => setter(e.target.value)} style={inputStyle} placeholder="••••••••" />
            </div>
          ))}
        </div>
        <button onClick={changePassword} style={{ marginTop: 16, background: "#1e293b", color: "#fff", border: "none", borderRadius: 10, padding: "10px 22px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          Update Password
        </button>
      </div>

      {/* Toggles */}
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #f1f5f9" }}>
        <h3 style={{ margin: "0 0 4px", fontWeight: 800, color: "#1e293b", fontSize: 16 }}>⚙️ Preferences</h3>
        <Toggle k="emailNotifs" label="Email Notifications" desc="Get notified about important updates via email" />
        <Toggle k="pushNotifs" label="Push Notifications" desc="Receive browser push notifications" />
        <Toggle k="darkMode" label="Dark Mode" desc="Switch to a dark color scheme (coming soon)" />
        <Toggle k="twoFactor" label="Two-Factor Authentication" desc="Extra security for your account" />
        <Toggle k="weeklyReport" label="Weekly Reports" desc="Receive a weekly summary every Monday" />
      </div>

      {/* Danger Zone */}
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1.5px solid #fee2e2" }}>
        <h3 style={{ margin: "0 0 8px", fontWeight: 800, color: "#ef4444", fontSize: 16 }}>⚠️ Danger Zone</h3>
        <p style={{ color: "#94a3b8", fontSize: 13, marginBottom: 14 }}>These actions are permanent and cannot be undone.</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button style={{ background: "#fee2e2", color: "#ef4444", border: "1.5px solid #fecaca", borderRadius: 10, padding: "9px 18px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
            Delete Account
          </button>
          <button style={{ background: "#fff7ed", color: "#f59e0b", border: "1.5px solid #fed7aa", borderRadius: 10, padding: "9px 18px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
            Export All Data
          </button>
        </div>
      </div>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "users", label: "Users", icon: "👥" },
  { id: "products", label: "Products", icon: "📦" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const pages = { dashboard: <DashboardPage />, users: <UsersPage />, products: <ProductsPage />, settings: <SettingsPage /> };

  const SIDEBAR_W = sidebarOpen ? 230 : 64;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f1f5f9", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f8fafc; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
        @keyframes slideIn { from { transform: translateX(60px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
      `}</style>

      {/* Sidebar */}
      <div style={{
        width: SIDEBAR_W, minHeight: "100vh", background: "#fff",
        boxShadow: "2px 0 12px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column",
        position: "fixed", top: 0, left: 0, zIndex: 100, transition: "width 0.2s ease", overflow: "hidden"
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1.5px solid #f1f5f9", flexShrink: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
            ⚡
          </div>
          {sidebarOpen && <span style={{ fontWeight: 900, fontSize: 17, color: "#1e293b", whiteSpace: "nowrap" }}>AdminPanel</span>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
          {NAV_ITEMS.map(item => {
            const active = page === item.id;
            return (
              <button key={item.id} onClick={() => setPage(item.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                  borderRadius: 10, border: "none", cursor: "pointer", width: "100%", textAlign: "left",
                  background: active ? "#ede9fe" : "transparent",
                  color: active ? "#7c3aed" : "#64748b",
                  fontWeight: active ? 700 : 500, fontSize: 14, transition: "all 0.15s",
                  whiteSpace: "nowrap", overflow: "hidden"
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = "#f8fafc"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User */}
        {sidebarOpen && (
          <div style={{ padding: "14px 16px", borderTop: "1.5px solid #f1f5f9", display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar initials="AU" idx={0} size={34} />
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#1e293b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Admin User</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>Super Admin</div>
            </div>
          </div>
        )}
      </div>

      {/* Main */}
      <div style={{ marginLeft: SIDEBAR_W, flex: 1, display: "flex", flexDirection: "column", transition: "margin-left 0.2s ease" }}>
        {/* Topbar */}
        <div style={{ background: "#fff", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 1px 6px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 50 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button onClick={() => setSidebarOpen(p => !p)}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#64748b", padding: 4 }}>
              ☰
            </button>
            <span style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>
              {NAV_ITEMS.find(n => n.id === page)?.icon} {NAV_ITEMS.find(n => n.id === page)?.label}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500, letterSpacing: "0.04em" }}>
              {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
            <button style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#64748b", position: "relative" }}>
              🔔
              <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, background: "#ef4444", borderRadius: "50%", display: "block" }} />
            </button>
            <Avatar initials="AU" idx={0} size={32} />
          </div>
        </div>

        {/* Page Content */}
        <div style={{ padding: "28px 28px", flex: 1 }}>
          {pages[page]}
        </div>
      </div>
    </div>
  );
}
