import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  KeyRound,
  LogOut,
  MapPin,
  Package,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { openRazorpayCheckout } from "../../utils/razorpay";
import "../Account/Account.css";
import "./OrderDetails.css";

const SIDEBAR_TABS = [
  { id: "profile", label: "My Profile", icon: UserRound },
  { id: "address", label: "Address", icon: MapPin },
  { id: "orders", label: "My Orders", icon: Package },
  { id: "password", label: "Reset Password", icon: KeyRound },
];

const STEPS = ["Pending", "Processing", "Shipped", "Delivered"];

const formatINR = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { API_BASE, user, isAuthenticated, loading, logout, authFetch } = useAuth();

  const [order, setOrder] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [paying, setPaying] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login", {
        replace: true,
        state: { from: `/order/${id}`, message: "Please login to view order details." },
      });
    }
  }, [loading, isAuthenticated, navigate, id]);

  const loadOrder = async () => {
    try {
      setFetching(true);
      const json = await authFetch(`/api/users/orders/${id}`);
      setOrder(json.data);
    } catch (err) {
      setMsg({ type: "error", text: err.message || "Order not found." });
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && id) {
      loadOrder();
    }
  }, [isAuthenticated, id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleRetryPay = async () => {
    if (!order) return;
    try {
      setPaying(true);
      setMsg(null);
      const retryRes = await authFetch(`/api/payment/retry/${order._id}`, {
        method: "POST",
      });
      const { keyId, razorpayOrderId, amount, currency } = retryRes.data;

      await openRazorpayCheckout({
        keyId,
        razorpayOrderId,
        amount,
        currency,
        name: "SM ENTERPRISE",
        description: `Order ${order.orderId}`,
        prefill: {
          name: order.customer || user?.name || "",
          email: user?.email || "",
          contact: order.phone || user?.phone || "",
        },
        onSuccess: async (response) => {
          try {
            await authFetch("/api/payment/verify", {
              method: "POST",
              body: JSON.stringify(response),
            });
            setMsg({ type: "success", text: "Payment completed! Order confirmed." });
            await loadOrder();
          } catch (err) {
            setMsg({ type: "error", text: err.message });
          } finally {
            setPaying(false);
          }
        },
        onFailed: async () => {
          try {
            await authFetch("/api/payment/failed", {
              method: "POST",
              body: JSON.stringify({ razorpay_order_id: razorpayOrderId }),
            });
          } catch {
            /* ignore */
          }
          setPaying(false);
          setMsg({ type: "error", text: "Payment failed. Please try again." });
          await loadOrder();
        },
        onDismiss: () => {
          setPaying(false);
        },
      });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
      setPaying(false);
    }
  };

  const resolveImg = (url = "") => {
    if (!url) return "";
    if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
    return url;
  };

  const canPay =
    order &&
    ["Failed", "Pending", "Unpaid"].includes(order.paymentStatus) &&
    order.status !== "Cancelled";

  const currentStepIdx = order ? STEPS.indexOf(order.status) : -1;

  return (
    <section className="ac-page">
      <div className="ac-wrap">
        <div className="ac-layout">
          {/* LEFT SIDEBAR */}
          <aside className="ac-sidebar">
            {user && (
              <div className="ac-user-box">
                <span className="ac-avatar">
                  {user.avatar ? (
                    <img src={resolveImg(user.avatar)} alt={user.name} />
                  ) : (
                    (user.name || "U").charAt(0).toUpperCase()
                  )}
                </span>
                <div>
                  <strong>{user.name}</strong>
                  <small>{user.email}</small>
                </div>
              </div>
            )}

            <nav className="ac-tabs" aria-label="Account navigation">
              {SIDEBAR_TABS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={item.id === "orders" ? "is-active" : ""}
                    onClick={() => navigate(`/account?tab=${item.id}`)}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                className="ac-logout"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                <LogOut size={17} />
                <span>Logout</span>
              </button>
            </nav>
          </aside>

          {/* RIGHT ORDER DETAILS */}
          <main className="ac-content">
            <Link to="/account?tab=orders" className="od-back">
              <ArrowLeft size={15} />
              <span>Back to My Orders</span>
            </Link>

            {msg && (
              <div className={`ac-msg is-${msg.type}`} role="status">
                {msg.type === "success" && <CheckCircle2 size={16} />}
                <span>{msg.text}</span>
              </div>
            )}

            {fetching ? (
              <div className="ac-card">Loading order details...</div>
            ) : !order ? (
              <div className="ac-card">Order not found.</div>
            ) : (
              <div className="ac-card od-card">
                <div className="od-head">
                  <div>
                    <h2>Order {order.orderId}</h2>
                    <small className="od-date">
                      Placed on{" "}
                      {new Date(order.createdAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </small>
                  </div>

                  <div className="od-badges">
                    <span className={`ac-status is-${String(order.status).toLowerCase()}`}>
                      {order.status}
                    </span>
                    <span
                      className={`od-pay-badge is-${String(order.paymentStatus).toLowerCase()}`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>

                {/* STATUS TIMELINE */}
                {order.status !== "Cancelled" && (
                  <div className="od-timeline">
                    {STEPS.map((step, idx) => (
                      <div
                        key={step}
                        className={`od-step ${idx <= currentStepIdx ? "is-done" : ""}`}
                      >
                        <span className="od-step-dot" />
                        <small>{step}</small>
                      </div>
                    ))}
                  </div>
                )}

                {/* PRODUCT INFO */}
                <div className="od-product-row">
                  <div className="od-product-img">
                    {order.image ? (
                      <img src={resolveImg(order.image)} alt={order.product} />
                    ) : (
                      <ShoppingBag size={26} />
                    )}
                  </div>
                  <div className="od-product-body">
                    <strong>{order.product}</strong>
                    <small>
                      {formatINR(order.price)} × {order.quantity}
                    </small>
                  </div>
                  <div className="od-product-total">
                    <strong>{formatINR(order.totalAmount)}</strong>
                  </div>
                </div>

                {/* DELIVERY + PAYMENT GRID */}
                <div className="od-info-grid">
                  <div className="od-info-box">
                    <h3>
                      <MapPin size={15} /> Delivery Address
                    </h3>
                    <strong>{order.customer}</strong>
                    <p>{order.address}</p>
                    <small>Phone: {order.phone}</small>
                  </div>

                  <div className="od-info-box">
                    <h3>
                      <CreditCard size={15} /> Payment Summary
                    </h3>
                    <div className="od-sum-row">
                      <span>Method</span>
                      <strong>{order.payment}</strong>
                    </div>
                    <div className="od-sum-row">
                      <span>Status</span>
                      <strong>{order.paymentStatus}</strong>
                    </div>
                    {order.razorpayPaymentId && (
                      <div className="od-sum-row">
                        <span>Payment ID</span>
                        <small>{order.razorpayPaymentId}</small>
                      </div>
                    )}
                    <div className="od-sum-row od-grand">
                      <span>Total</span>
                      <strong>{formatINR(order.totalAmount)}</strong>
                    </div>
                  </div>
                </div>

                {canPay && (
                  <div className="od-retry-bar">
                    <span>Payment is incomplete. Complete payment to confirm this order.</span>
                    <button
                      type="button"
                      className="ac-primary"
                      onClick={handleRetryPay}
                      disabled={paying}
                    >
                      <CreditCard size={16} />
                      <span>{paying ? "Opening Razorpay..." : `Pay ${formatINR(order.totalAmount)} Now`}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
}
