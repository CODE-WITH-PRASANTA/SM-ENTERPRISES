import React, { useState, useMemo, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import {
  ShoppingBag,
  Package,
  Truck,
  CheckCircle2,
  Clock3,
  Search,
  Eye,
  X,
  Filter,
  IndianRupee,
  ShoppingCart,
  User,
  Phone,
  MapPin,
  CalendarDays,
  CreditCard,
  ChevronDown,
  RotateCcw,
  ImageIcon,
  ClipboardList,
} from "lucide-react";

import "./Order.css";

const STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const STORAGE_KEY = "sm-enterprise-orders";

const SAMPLE_ORDERS = [
  {
    id: "SM-1001",
    customer: "Rahul Sahoo",
    phone: "9876543210",
    address: "Bhubaneswar, Odisha",
    product: "AquaPure RO+UV 8L Water Purifier",
    category: "Water Purifier",
    image: "https://www.rocareindia.com/uploads/product_image/product_658_1.jpg",
    quantity: 1,
    price: 11999,
    gst: 18,
    date: "2026-12-18",
    payment: "UPI",
    paymentStatus: "Paid",
    status: "Pending",
  },
  {
    id: "SM-1002",
    customer: "Priya Mishra",
    phone: "9876501234",
    address: "Cuttack, Odisha",
    product: "CoolFlow 40L Steel Water Cooler",
    category: "Water Cooler",
    image: "https://tiimg.tistatic.com/fp/2/004/239/water-cooler-521.jpg",
    quantity: 2,
    price: 18999,
    gst: 18,
    date: "2026-12-17",
    payment: "Cash on Delivery",
    paymentStatus: "Unpaid",
    status: "Processing",
  },
  {
    id: "SM-1003",
    customer: "Ankit Das",
    phone: "9876541230",
    address: "Puri, Odisha",
    product: "ClearAir 60cm Auto-Clean Chimney",
    category: "Chimney",
    image: "https://ventoraindia.com/cdn/shop/files/LuxChim_Chimney_60_cm_White_588x588_crop_center.png?v=1776625007",
    quantity: 1,
    price: 12999,
    gst: 18,
    date: "2026-12-16",
    payment: "Card",
    paymentStatus: "Paid",
    status: "Shipped",
  },
  {
    id: "SM-1004",
    customer: "Sneha Nayak",
    phone: "9876512345",
    address: "Bhubaneswar, Odisha",
    product: "FlameCraft 3 Burner Glass Cook Top",
    category: "Cook Tops",
    image: "https://nandilathgmart.com/wp-content/uploads/2025/04/Sera-70-1024x1024.jpg",
    quantity: 1,
    price: 5499,
    gst: 18,
    date: "2026-12-15",
    payment: "UPI",
    paymentStatus: "Paid",
    status: "Delivered",
  },
  {
    id: "SM-1005",
    customer: "Amit Kumar",
    phone: "9876545678",
    address: "Khordha, Odisha",
    product: "AquaPure Commercial RO 50 LPH",
    category: "Commercial RO",
    image: "https://d91ztqmtx7u1k.cloudfront.net/ClientContent/Images/ExtraLarge/commercial-reverse-osmosis-sys-20240605213503756.png",
    quantity: 1,
    price: 42999,
    gst: 18,
    date: "2026-12-14",
    payment: "Bank Transfer",
    paymentStatus: "Paid",
    status: "Delivered",
  },
];

const money = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const total = (order) =>
  Number(order.price || 0) * Number(order.quantity || 0);

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(`${date.slice(0, 10)}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function loadOrders() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return SAMPLE_ORDERS;

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : SAMPLE_ORDERS;
  } catch {
    return SAMPLE_ORDERS;
  }
}

function StatusBadge({ status }) {
  return (
    <span
      className={`ord-badge ord-${String(status).toLowerCase()}`}
    >
      <span className="ord-badge-dot" />
      {status}
    </span>
  );
}

function ProductImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="ord-product-image">
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <ImageIcon size={22} />
      )}
    </div>
  );
}

function AnimatedCount({ value }) {
  const [count, setCount] = useState(value);
  const previous = useRef(value);

  useEffect(() => {
    const start = previous.current;
    const end = Number(value);

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(end);
      previous.current = end;
      return;
    }

    let frame;
    let started;

    const animate = (time) => {
      if (started === undefined) started = time;

      const progress = Math.min((time - started) / 450, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(start + (end - start) * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        previous.current = end;
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{count}</>;
}

export default function Order() {
  const [orders, setOrders] = useState(loadOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(null);
  const [toast, setToast] = useState("");

  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  const selected = orders.find((order) => order.id === selectedId);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      setToast("Unable to save orders on this device.");
    }
  }, [orders]);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => setToast(""), 2800);

    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!selectedId) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === "Escape") {
        setSelectedId(null);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      triggerRef.current?.focus();
    };
  }, [selectedId]);

  const stats = useMemo(
    () => [
      {
        label: "Total Orders",
        value: orders.length,
        icon: ShoppingBag,
        color: "blue",
        filter: "All",
      },
      {
        label: "Pending",
        value: orders.filter((o) => o.status === "Pending").length,
        icon: Clock3,
        color: "orange",
        filter: "Pending",
      },
      {
        label: "Shipped",
        value: orders.filter((o) => o.status === "Shipped").length,
        icon: Truck,
        color: "purple",
        filter: "Shipped",
      },
      {
        label: "Delivered",
        value: orders.filter((o) => o.status === "Delivered").length,
        icon: CheckCircle2,
        color: "green",
        filter: "Delivered",
      },
    ],
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesSearch = [
        order.id,
        order.customer,
        order.phone,
        order.product,
        order.category,
        order.address,
        order.payment,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      );

      return (
        matchesSearch &&
        (filter === "All" || order.status === filter)
      );
    });
  }, [orders, search, filter]);

  const updateStatus = (id, status) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );

    setToast("Order status updated successfully");
  };

  const updatePayment = (id, paymentStatus) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, paymentStatus } : order
      )
    );

    setToast("Payment status updated successfully");
  };

  const resetFilters = () => {
    setSearch("");
    setFilter("All");
  };

  const openOrder = (id, event) => {
    triggerRef.current = event.currentTarget;
    setSelectedId(id);
  };

  return (
    <section className="ord-page">
      <header className="ord-heading">
        <div className="ord-heading-main">
          <div className="ord-heading-icon">
            <ShoppingCart size={26} strokeWidth={1.8} />
          </div>

          <div>
            <h1>Orders</h1>
            <p>Manage and track customer orders.</p>
          </div>
        </div>
      </header>

      {/* Order statistics */}
      <div className="ord-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const active = filter === stat.filter;

          return (
            <button
              type="button"
              key={stat.label}
              className={`ord-stat ${active ? "ord-stat-active" : ""}`}
              onClick={() => setFilter(stat.filter)}
              aria-pressed={active}
            >
              <div className={`ord-stat-icon ord-icon-${stat.color}`}>
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="ord-stat-content">
                <span>{stat.label}</span>
                <strong>
                  <AnimatedCount value={stat.value} />
                </strong>
              </div>
            </button>
          );
        })}
      </div>

      {/* Orders panel */}
      <div className="ord-panel">
        <div className="ord-panel-head">
          <div className="ord-panel-title">
            <div className="ord-panel-icon">
              <ClipboardList size={20} />
            </div>

            <div>
              <h2>All Orders</h2>
              <p>{filteredOrders.length} orders found</p>
            </div>
          </div>

          <div className="ord-tools">
            <div className="ord-search">
              <Search size={18} />

              <input
                type="search"
                placeholder="Search orders..."
                aria-label="Search orders"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  className="ord-search-clear"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="ord-filter">
              <Filter size={16} />

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                aria-label="Filter orders by status"
              >
                <option value="All">All Status</option>

                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <ChevronDown size={14} className="ord-filter-arrow" />
            </div>

            <button
              type="button"
              className="ord-reset"
              onClick={resetFilters}
              title="Reset search and filters"
              aria-label="Reset search and filters"
            >
              <RotateCcw size={17} />
            </button>
          </div>
        </div>

        {/* Desktop and tablet table */}
        {filteredOrders.length > 0 && (
          <div className="ord-table-wrap">
            <table className="ord-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong className="ord-id">{order.id}</strong>
                    </td>

                    <td>
                      <strong className="ord-customer">
                        {order.customer}
                      </strong>
                      <small>{order.phone}</small>
                    </td>

                    <td>
                      <div className="ord-product">
                        <ProductImage
                          key={order.image}
                          src={order.image}
                          alt={order.product}
                        />

                        <div className="ord-product-text">
                          <strong>{order.product}</strong>
                          <small>Qty: {order.quantity}</small>
                        </div>
                      </div>
                    </td>

                    <td className="ord-date">
                      {formatDate(order.date)}
                    </td>

                    <td>
                      <strong className="ord-amount">
                        {money(total(order))}
                      </strong>
                    </td>

                    <td>
                      <StatusBadge status={order.status} />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="ord-view"
                        onClick={(event) => openOrder(order.id, event)}
                        aria-label={`View order ${order.id}`}
                        title="View order"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Mobile order cards */}
        <div className="ord-mobile-list">
          {filteredOrders.map((order) => (
            <article className="ord-mobile-card" key={order.id}>
              <div className="ord-mobile-head">
                <strong className="ord-id">{order.id}</strong>
                <StatusBadge status={order.status} />
              </div>

              <div className="ord-product">
                <ProductImage
                  key={order.image}
                  src={order.image}
                  alt={order.product}
                />

                <div className="ord-product-text">
                  <strong>{order.product}</strong>
                  <small>Qty: {order.quantity}</small>
                </div>
              </div>

              <div className="ord-mobile-info">
                <span>
                  <User size={15} />
                  {order.customer}
                </span>

                <strong className="ord-amount">
                  {money(total(order))}
                </strong>
              </div>

              <div className="ord-mobile-bottom">
                <small>
                  <CalendarDays size={14} />
                  {formatDate(order.date)}
                </small>

                <button
                  type="button"
                  className="ord-detail-btn"
                  onClick={(event) => openOrder(order.id, event)}
                >
                  <Eye size={16} />
                  View Order
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="ord-empty">
            <div className="ord-empty-icon">
              <Package size={30} />
            </div>

            <h3>No orders found</h3>
            <p>Try another search or status filter.</p>

            <button
              type="button"
              className="ord-detail-btn"
              onClick={resetFilters}
            >
              <RotateCcw size={15} />
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Order details popup */}
      {selected &&
        createPortal(
          <div
            className="ord-overlay"
            onClick={() => setSelectedId(null)}
          >
            <div
              className="ord-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ord-modal-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="ord-modal-head">
                <div>
                  <h2 id="ord-modal-title">Order Details</h2>
                  <p>{selected.id}</p>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  className="ord-close"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close order details"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="ord-modal-body">
                <div className="ord-detail-product">
                  <ProductImage
                    key={selected.image}
                    src={selected.image}
                    alt={selected.product}
                  />

                  <div>
                    <h3>{selected.product}</h3>
                    <p>{selected.category}</p>
                    <strong>{money(selected.price)}</strong>
                  </div>
                </div>

                <h3 className="ord-subtitle">
                  Customer Information
                </h3>

                <div className="ord-info-grid">
                  <div>
                    <User size={17} />
                    <span>{selected.customer}</span>
                  </div>

                  <div>
                    <Phone size={17} />
                    <span>{selected.phone}</span>
                  </div>

                  <div>
                    <MapPin size={17} />
                    <span>{selected.address}</span>
                  </div>

                  <div>
                    <CalendarDays size={17} />
                    <span>{formatDate(selected.date)}</span>
                  </div>
                </div>

                <h3 className="ord-subtitle">
                  Order Information
                </h3>

                <div className="ord-summary">
                  <div>
                    <span>Quantity</span>
                    <strong>{selected.quantity}</strong>
                  </div>

                  <div>
                    <span>Unit Price</span>
                    <strong>{money(selected.price)}</strong>
                  </div>

                  <div>
                    <span>GST</span>
                    <strong>{selected.gst}%</strong>
                  </div>

                  <div>
                    <span>
                      <CreditCard size={15} />
                      Payment Method
                    </span>
                    <strong>{selected.payment}</strong>
                  </div>

                  <div>
                    <label htmlFor="ord-payment-status">
                      Payment Status
                    </label>

                    <select
                      id="ord-payment-status"
                      value={selected.paymentStatus}
                      onChange={(event) =>
                        updatePayment(selected.id, event.target.value)
                      }
                    >
                      <option value="Paid">Paid</option>
                      <option value="Unpaid">Unpaid</option>
                    </select>
                  </div>

                  <div className="ord-total">
                    <span>
                      <IndianRupee size={16} />
                      Total
                    </span>

                    <strong>{money(total(selected))}</strong>
                  </div>
                </div>

                <div className="ord-status-control">
                  <label htmlFor="ord-order-status">
                    Update Order Status
                  </label>

                  <div className="ord-select-wrap">
                    <select
                      id="ord-order-status"
                      value={selected.status}
                      onChange={(event) =>
                        updateStatus(selected.id, event.target.value)
                      }
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    <ChevronDown size={16} />
                  </div>
                </div>
              </div>

              <div className="ord-modal-foot">
                <button
                  type="button"
                  className="ord-done"
                  onClick={() => setSelectedId(null)}
                >
                  Done
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {toast && (
        <div className="ord-toast" role="status">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </section>
  );
}