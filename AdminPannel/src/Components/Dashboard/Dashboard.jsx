import React, { useState } from "react";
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
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  CalendarDays,
  LayoutDashboard,
  Clock3,
  CheckCircle2,
  Truck,
  XCircle,
  Activity,
  Boxes,
  BarChart3,
} from "lucide-react";

import "./Dashboard.css";

// =====================================================
// DEMO DASHBOARD DATA
// =====================================================

const stats = [
  {
    title: "Total Products",
    value: "1,248",
    change: "+12.5%",
    icon: Package,
    color: "blue",
  },
  {
    title: "Total Categories",
    value: "24",
    change: "+8.2%",
    icon: Layers,
    color: "sky",
  },
  {
    title: "Total Orders",
    value: "856",
    change: "+18.4%",
    icon: ShoppingCart,
    color: "purple",
  },
  {
    title: "Total Revenue",
    value: "₹2,45,800",
    change: "+15.6%",
    icon: IndianRupee,
    color: "green",
  },
];

const monthlySales = [
  { name: "Jan", sales: 18000, orders: 32 },
  { name: "Feb", sales: 25000, orders: 45 },
  { name: "Mar", sales: 21000, orders: 38 },
  { name: "Apr", sales: 32000, orders: 58 },
  { name: "May", sales: 28000, orders: 49 },
  { name: "Jun", sales: 39000, orders: 67 },
  { name: "Jul", sales: 35000, orders: 61 },
  { name: "Aug", sales: 48000, orders: 82 },
  { name: "Sep", sales: 42000, orders: 74 },
  { name: "Oct", sales: 55000, orders: 95 },
  { name: "Nov", sales: 49000, orders: 86 },
  { name: "Dec", sales: 62000, orders: 108 },
];

const weeklySales = [
  { name: "Mon", sales: 4500, orders: 8 },
  { name: "Tue", sales: 6200, orders: 12 },
  { name: "Wed", sales: 5100, orders: 10 },
  { name: "Thu", sales: 7800, orders: 15 },
  { name: "Fri", sales: 6900, orders: 13 },
  { name: "Sat", sales: 9200, orders: 18 },
  { name: "Sun", sales: 8400, orders: 16 },
];

const yearlySales = [
  { name: "2022", sales: 120000, orders: 420 },
  { name: "2023", sales: 165000, orders: 530 },
  { name: "2024", sales: 198000, orders: 640 },
  { name: "2025", sales: 220000, orders: 740 },
  { name: "2026", sales: 245800, orders: 856 },
];

const orderStatus = [
  {
    name: "Delivered",
    value: 485,
    color: "#1765c1",
    icon: CheckCircle2,
  },
  {
    name: "Processing",
    value: 192,
    color: "#38bdf8",
    icon: Clock3,
  },
  {
    name: "Shipped",
    value: 125,
    color: "#8b5cf6",
    icon: Truck,
  },
  {
    name: "Cancelled",
    value: 54,
    color: "#f87171",
    icon: XCircle,
  },
];

const recentOrders = [
  {
    id: "SM-1001",
    customer: "Rahul Kumar",
    product: "Water Purifier",
    amount: 8499,
    status: "Delivered",
  },
  {
    id: "SM-1002",
    customer: "Priya Sharma",
    product: "Water Pump",
    amount: 3250,
    status: "Processing",
  },
  {
    id: "SM-1003",
    customer: "Amit Das",
    product: "RO Filter",
    amount: 1499,
    status: "Shipped",
  },
  {
    id: "SM-1004",
    customer: "Sneha Patel",
    product: "Water Purifier",
    amount: 9999,
    status: "Delivered",
  },
  {
    id: "SM-1005",
    customer: "Rakesh Sahu",
    product: "Water Motor",
    amount: 4500,
    status: "Cancelled",
  },
];

const topProducts = [
  {
    name: "Water Purifier",
    category: "Purifiers",
    sold: 245,
    percent: 88,
  },
  {
    name: "Water Pump",
    category: "Pumps",
    sold: 186,
    percent: 72,
  },
  {
    name: "RO Filter",
    category: "Filters",
    sold: 152,
    percent: 58,
  },
  {
    name: "Water Motor",
    category: "Motors",
    sold: 98,
    percent: 42,
  },
];

const formatMoney = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

// =====================================================
// CUSTOM CHART TOOLTIP
// =====================================================

const SalesTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="sm-chart-tooltip">
      <strong>{label}</strong>
      <p>Sales: {formatMoney(payload[0].value)}</p>
    </div>
  );
};

// =====================================================
// DASHBOARD COMPONENT
// =====================================================

const Dashboard = () => {
  const [period, setPeriod] = useState("Monthly");

  const chartData =
    period === "Weekly"
      ? weeklySales
      : period === "Yearly"
      ? yearlySales
      : monthlySales;

  const totalOrders = orderStatus.reduce(
    (total, item) => total + item.value,
    0
  );

  return (
    <div className="sm-dashboard">

      {/* ================= HEADER ================= */}

      <div className="sm-dash-header">
        <div className="sm-dash-heading">
          <div className="sm-heading-icon">
            <LayoutDashboard size={27} />
          </div>

          <div>
            <h1>Dashboard</h1>
            <p>
              Welcome to SM Enterprises Admin Panel
            </p>
          </div>
        </div>

        <div className="sm-header-badge">
          <Activity size={16} />
          <span>Overview</span>
        </div>
      </div>

      {/* ================= STAT CARDS ================= */}

      <div className="sm-stat-grid">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className={`sm-stat-card sm-${item.color}`}
              key={item.title}
              style={{
                animationDelay: `${index * 80}ms`,
              }}
            >
              <div className="sm-stat-top">
                <div className="sm-stat-icon">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="sm-stat-arrow"
                />
              </div>

              <div className="sm-stat-content">
                <p className="sm-stat-label">
                  {item.title}
                </p>

                <h2>{item.value}</h2>
              </div>

              <div className="sm-stat-footer">
                <span className="sm-growth">
                  <TrendingUp size={14} />
                  {item.change}
                </span>

                <span className="sm-comparison">
                  vs last period
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= CHART SECTION ================= */}

      <div className="sm-chart-grid">

        {/* SALES CHART */}

        <div className="sm-panel sm-sales-panel">
          <div className="sm-panel-header">
            <div>
              <h3>Sales Overview</h3>
              <p>Track your sales performance</p>
            </div>

            <div className="sm-period-select">
              <CalendarDays size={16} />

              <select
                value={period}
                onChange={(e) =>
                  setPeriod(e.target.value)
                }
                aria-label="Sales chart period"
              >
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </div>
          </div>

          <div className="sm-sales-chart">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <AreaChart
                data={chartData}
                margin={{
                  top: 15,
                  right: 10,
                  left: 0,
                  bottom: 5,
                }}
              >
                <defs>
                  <linearGradient
                    id="smSalesGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#2584e8"
                      stopOpacity={0.4}
                    />

                    <stop
                      offset="100%"
                      stopColor="#38bdf8"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="4 5"
                  vertical={false}
                  stroke="#dce6f1"
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#64748b",
                    fontSize: 12,
                  }}
                  tickMargin={12}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={55}
                  tick={{
                    fill: "#64748b",
                    fontSize: 11,
                  }}
                  tickFormatter={(value) =>
                    `₹${value / 1000}k`
                  }
                />

                <Tooltip
                  content={<SalesTooltip />}
                />

                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#1264bd"
                  strokeWidth={3}
                  fill="url(#smSalesGradient)"
                  animationDuration={1000}
                  activeDot={{
                    r: 6,
                    stroke: "#ffffff",
                    strokeWidth: 3,
                    fill: "#1264bd",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ORDER STATUS CHART */}

        <div className="sm-panel sm-status-panel">
          <div className="sm-panel-header">
            <div>
              <h3>Order Status</h3>
              <p>Orders distribution</p>
            </div>

            <div className="sm-panel-icon">
              <BarChart3 size={20} />
            </div>
          </div>

          <div className="sm-donut-wrap">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={orderStatus}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="67%"
                  outerRadius="91%"
                  paddingAngle={4}
                  cornerRadius={5}
                  stroke="none"
                  animationDuration={1100}
                >
                  {orderStatus.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="sm-donut-center">
              <strong>{totalOrders}</strong>
              <span>Total Orders</span>
            </div>
          </div>

          <div className="sm-status-list">
            {orderStatus.map((item) => (
              <div
                className="sm-status-row"
                key={item.name}
              >
                <div className="sm-status-name">
                  <span
                    className="sm-status-dot"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />

                  {item.name}
                </div>

                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= RECENT ORDERS ================= */}

      <div className="sm-panel sm-orders-panel">
        <div className="sm-panel-header">
          <div>
            <h3>Recent Orders</h3>
            <p>Latest customer order activity</p>
          </div>

          <div className="sm-panel-icon">
            <ShoppingCart size={20} />
          </div>
        </div>

        <div className="sm-table-scroll">
          <table className="sm-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="sm-order-id">
                    #{order.id}
                  </td>

                  <td>
                    <div className="sm-customer">
                      <span className="sm-avatar">
                        {order.customer.charAt(0)}
                      </span>

                      {order.customer}
                    </div>
                  </td>

                  <td>{order.product}</td>

                  <td className="sm-amount">
                    {formatMoney(order.amount)}
                  </td>

                  <td>
                    <span
                      className={`sm-order-badge sm-badge-${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= TOP PRODUCTS ================= */}

      <div className="sm-panel sm-products-panel">
        <div className="sm-panel-header">
          <div>
            <h3>Top Products</h3>
            <p>Best performing products</p>
          </div>

          <div className="sm-panel-icon">
            <Boxes size={20} />
          </div>
        </div>

        <div className="sm-products-list">
          {topProducts.map((product, index) => (
            <div
              className="sm-product-row"
              key={product.name}
            >
              <div className="sm-product-rank">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="sm-product-info">
                <div className="sm-product-title">
                  <strong>{product.name}</strong>
                  <span>{product.sold} sold</span>
                </div>

                <p>{product.category}</p>

                <div className="sm-progress-track">
                  <div
                    className="sm-progress-fill"
                    style={{
                      width: `${product.percent}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;