import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  Package,
  ShoppingCart,
  Layers,
  IndianRupee,
  Users,
  MapPinned,
  MessageSquare,
  AlertTriangle,
  ArrowUpRight,
  LayoutDashboard,
  Clock3,
  CheckCircle2,
  Truck,
  XCircle,
  RefreshCw,
} from "lucide-react";

import "./Dashboard.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const STATS_API = `${API_BASE}/api/dashboard/stats`;

const formatINR = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const formatDate = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
};

const EMPTY_DATA = {
  totalProducts: 0,
  lowStockProducts: 0,
  totalCategories: 0,
  totalOrders: 0,
  totalUsers: 0,
  totalServiceAreas: 0,
  totalEnquiries: 0,
  newEnquiries: 0,
  totalRevenue: 0,
  grossOrderValue: 0,
  orderStatus: { Pending: 0, Processing: 0, Shipped: 0, Delivered: 0, Cancelled: 0 },
  paymentStatus: { Paid: 0, Pending: 0, Failed: 0, Unpaid: 0 },
  monthlySales: [],
  recentOrders: [],
  recentEnquiries: [],
  lowStockList: [],
};

const Dashboard = () => {
  const [data, setData] = useState(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [metric, setMetric] = useState("sales"); // "sales" | "orders"

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(STATS_API);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load dashboard data.");
      }
      setData({ ...EMPTY_DATA, ...json.data });
    } catch (err) {
      setError(err.message || "Unable to connect to backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const primaryCards = [
    {
      title: "Paid Revenue",
      value: formatINR(data.totalRevenue),
      sub: `Gross: ${formatINR(data.grossOrderValue)}`,
      icon: IndianRupee,
      color: "green",
      to: "/admin/orders",
    },
    {
      title: "Total Orders",
      value: data.totalOrders.toLocaleString("en-IN"),
      sub: `${data.paymentStatus.Paid} paid • ${data.paymentStatus.Pending + data.paymentStatus.Failed} pending`,
      icon: ShoppingCart,
      color: "purple",
      to: "/admin/orders",
    },
    {
      title: "Total Products",
      value: data.totalProducts.toLocaleString("en-IN"),
      sub: `${data.lowStockProducts} low stock`,
      icon: Package,
      color: "blue",
      to: "/admin/manage-products",
    },
    {
      title: "Total Categories",
      value: data.totalCategories.toLocaleString("en-IN"),
      sub: "Active catalog groups",
      icon: Layers,
      color: "sky",
      to: "/admin/categories",
    },
  ];

  const secondaryCards = [
    {
      title: "Registered Users",
      value: data.totalUsers,
      icon: Users,
      to: "/admin/users",
    },
    {
      title: "Service Areas",
      value: data.totalServiceAreas,
      icon: MapPinned,
      to: "/admin/service-area/manage",
    },
    {
      title: "New Enquiries",
      value: data.newEnquiries,
      sub: `${data.totalEnquiries} total`,
      icon: MessageSquare,
      to: "/admin/contact-information",
    },
    {
      title: "Low Stock Alerts",
      value: data.lowStockProducts,
      sub: "Qty ≤ 5",
      icon: AlertTriangle,
      to: "/admin/manage-products",
      warn: data.lowStockProducts > 0,
    },
  ];

  const orderStatusData = [
    { name: "Delivered", value: data.orderStatus.Delivered, color: "#16a34a", icon: CheckCircle2 },
    { name: "Processing", value: data.orderStatus.Processing, color: "#0ea5e9", icon: Clock3 },
    { name: "Shipped", value: data.orderStatus.Shipped, color: "#6366f1", icon: Truck },
    { name: "Pending", value: data.orderStatus.Pending, color: "#f59e0b", icon: Clock3 },
    { name: "Cancelled", value: data.orderStatus.Cancelled, color: "#ef4444", icon: XCircle },
  ];

  const pieData = orderStatusData.filter((s) => s.value > 0);
  const chartData = data.monthlySales || [];

  return (
    <div className="dash-page">
      {/* HEADER */}
      <header className="dash-live-head">
        <div className="dash-live-title">
          <span className="dash-live-icon">
            <LayoutDashboard size={22} />
          </span>
          <div>
            <h1>Dashboard</h1>
            <p>Live overview of SM Enterprises store, orders, users, and enquiries.</p>
          </div>
        </div>

        <button
          type="button"
          className="dash-refresh-btn"
          onClick={fetchStats}
          disabled={loading}
        >
          <RefreshCw size={15} className={loading ? "dash-spin" : ""} />
          <span>{loading ? "Refreshing..." : "Refresh"}</span>
        </button>
      </header>

      {error && (
        <div className="dash-error" role="alert">
          <AlertTriangle size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* PRIMARY KPI CARDS */}
      <section className="dash-kpi-grid">
        {primaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link to={card.to} key={card.title} className={`dash-kpi is-${card.color}`}>
              <div className="dash-kpi-top">
                <span className="dash-kpi-icon">
                  <Icon size={20} />
                </span>
                <ArrowUpRight size={16} className="dash-kpi-arrow" />
              </div>
              <small>{card.title}</small>
              <strong>{loading ? "—" : card.value}</strong>
              <span className="dash-kpi-sub">{card.sub}</span>
            </Link>
          );
        })}
      </section>

      {/* SECONDARY MINI METRICS */}
      <section className="dash-mini-grid">
        {secondaryCards.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              to={item.to}
              key={item.title}
              className={`dash-mini-card ${item.warn ? "is-warn" : ""}`}
            >
              <span className="dash-mini-icon">
                <Icon size={18} />
              </span>
              <div>
                <small>{item.title}</small>
                <strong>{loading ? "—" : item.value}</strong>
                {item.sub && <em>{item.sub}</em>}
              </div>
            </Link>
          );
        })}
      </section>

      {/* CHARTS ROW */}
      <section className="dash-charts-grid">
        <div className="dash-panel">
          <div className="dash-panel-head">
            <div>
              <h2>Monthly Performance ({new Date().getFullYear()})</h2>
              <p>Live order revenue and volume from MongoDB</p>
            </div>
            <div className="dash-metric-tabs">
              <button
                type="button"
                className={metric === "sales" ? "is-active" : ""}
                onClick={() => setMetric("sales")}
              >
                Revenue
              </button>
              <button
                type="button"
                className={metric === "orders" ? "is-active" : ""}
                onClick={() => setMetric("orders")}
              >
                Orders
              </button>
            </div>
          </div>

          <div className="dash-chart-box">
            <ResponsiveContainer width="100%" height={270}>
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="dashBlueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2ecf7" />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => (metric === "sales" ? `₹${v}` : v)}
                />
                <Tooltip
                  formatter={(val) =>
                    metric === "sales" ? [formatINR(val), "Revenue"] : [val, "Orders"]
                  }
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #dbe9f7",
                    boxShadow: "0 10px 24px rgba(6,26,61,0.12)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={metric}
                  stroke="#0b4fa8"
                  strokeWidth={2.5}
                  fill="url(#dashBlueFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dash-panel">
          <div className="dash-panel-head">
            <div>
              <h2>Order Status</h2>
              <p>{data.totalOrders} total orders</p>
            </div>
            <Link to="/admin/orders" className="dash-panel-link">
              View all
            </Link>
          </div>

          <div className="dash-pie-wrap">
            {pieData.length === 0 ? (
              <div className="dash-empty">No orders yet.</div>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={82}
                    paddingAngle={3}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="dash-status-list">
            {orderStatusData.map((s) => (
              <div key={s.name} className="dash-status-row">
                <span className="dash-dot" style={{ background: s.color }} />
                <span className="dash-status-name">{s.name}</span>
                <strong>{s.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM TABLES ROW */}
      <section className="dash-bottom-grid">
        {/* RECENT ORDERS */}
        <div className="dash-panel">
          <div className="dash-panel-head">
            <div>
              <h2>Recent Orders</h2>
              <p>Latest Razorpay &amp; store orders</p>
            </div>
            <Link to="/admin/orders" className="dash-panel-link">
              Manage Orders
            </Link>
          </div>

          {data.recentOrders.length === 0 ? (
            <div className="dash-empty">No orders placed yet.</div>
          ) : (
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentOrders.map((ord) => (
                    <tr key={ord._id}>
                      <td>
                        <strong>{ord.orderId}</strong>
                        <small>{ord.product}</small>
                      </td>
                      <td>{ord.customer}</td>
                      <td className="dash-num">{formatINR(ord.totalAmount)}</td>
                      <td>
                        <span
                          className={`dash-pill is-${String(
                            ord.paymentStatus || "pending"
                          ).toLowerCase()}`}
                        >
                          {ord.paymentStatus}
                        </span>
                      </td>
                      <td className="dash-date">{formatDate(ord.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* RECENT ENQUIRIES + LOW STOCK */}
        <div className="dash-side-stack">
          <div className="dash-panel">
            <div className="dash-panel-head">
              <div>
                <h2>Recent Enquiries</h2>
                <p>{data.newEnquiries} new awaiting reply</p>
              </div>
              <Link to="/admin/contact-information" className="dash-panel-link">
                View all
              </Link>
            </div>

            {data.recentEnquiries.length === 0 ? (
              <div className="dash-empty">No enquiries yet.</div>
            ) : (
              <div className="dash-feed">
                {data.recentEnquiries.map((enq) => (
                  <div className="dash-feed-item" key={enq._id}>
                    <div>
                      <strong>{enq.name}</strong>
                      <small>{enq.subject}</small>
                    </div>
                    <span className={`dash-pill is-${String(enq.status).toLowerCase()}`}>
                      {enq.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="dash-panel">
            <div className="dash-panel-head">
              <div>
                <h2>Low Stock Products</h2>
                <p>Items with 5 or fewer units left</p>
              </div>
              <Link to="/admin/manage-products" className="dash-panel-link">
                Inventory
              </Link>
            </div>

            {data.lowStockList.length === 0 ? (
              <div className="dash-empty">All products are well stocked.</div>
            ) : (
              <div className="dash-feed">
                {data.lowStockList.map((prod) => (
                  <div className="dash-feed-item" key={prod._id}>
                    <div>
                      <strong>{prod.title}</strong>
                      <small>{prod.category}</small>
                    </div>
                    <span className="dash-pill is-failed">{prod.quantity} left</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
