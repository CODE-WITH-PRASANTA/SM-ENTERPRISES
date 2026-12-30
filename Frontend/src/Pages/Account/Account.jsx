import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  Camera,
  CheckCircle2,
  CreditCard,
  KeyRound,
  LogOut,
  MapPin,
  Package,
  Pencil,
  Plus,
  Trash2,
  UserRound,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { openRazorpayCheckout } from "../../utils/razorpay";
import "./Account.css";

const resolveAvatar = (apiBase, url = "") => {
  if (!url) return "";
  if (url.startsWith("/uploads/")) return `${apiBase}${url}`;
  return url;
};

const TABS = [
  { id: "profile", label: "My Profile", icon: UserRound },
  { id: "address", label: "Address", icon: MapPin },
  { id: "orders", label: "My Orders", icon: Package },
  { id: "password", label: "Reset Password", icon: KeyRound },
];

const EMPTY_ADDR = {
  label: "Home",
  fullName: "",
  phone: "",
  street: "",
  city: "",
  state: "Odisha",
  pincode: "",
  isDefault: false,
};

const formatINR = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

export default function Account() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { API_BASE, token, user, setUser, isAuthenticated, loading, logout, authFetch } = useAuth();
  const avatarInputRef = useRef(null);

  const initialTab = TABS.some((t) => t.id === searchParams.get("tab"))
    ? searchParams.get("tab")
    : "profile";

  const [tab, setTab] = useState(initialTab);
  const [msg, setMsg] = useState(null); // { type: "success" | "error", text }

  const [profile, setProfile] = useState({ name: "", email: "", phone: "" });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [avatarRemoved, setAvatarRemoved] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const [addresses, setAddresses] = useState([]);
  const [addrForm, setAddrForm] = useState(EMPTY_ADDR);
  const [editingAddrId, setEditingAddrId] = useState(null);
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [savingAddr, setSavingAddr] = useState(false);

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [payingOrderId, setPayingOrderId] = useState(null);

  useEffect(() => {
    if (location.state?.msg) {
      setMsg({ type: "success", text: location.state.msg });
      navigate(`${location.pathname}${location.search}`, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, location.search, navigate]);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingPass, setSavingPass] = useState(false);

  useEffect(() => {
    const paramTab = searchParams.get("tab");
    if (paramTab && TABS.some((t) => t.id === paramTab)) {
      setTab(paramTab);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login", {
        replace: true,
        state: { from: "/account", message: "Please login to view your account." },
      });
    }
  }, [loading, isAuthenticated, navigate]);

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
      if (!avatarFile && !avatarRemoved) {
        setAvatarPreview(resolveAvatar(API_BASE, user.avatar || ""));
      }
    }
  }, [user, API_BASE, avatarFile, avatarRemoved]);

  /* Load addresses from standalone /api/addresses */
  useEffect(() => {
    if (!isAuthenticated) return;
    const loadAddresses = async () => {
      try {
        const json = await authFetch("/api/addresses");
        setAddresses(Array.isArray(json.data) ? json.data : []);
      } catch (err) {
        console.error("Failed to fetch addresses:", err);
      }
    };
    loadAddresses();
  }, [isAuthenticated, authFetch]);

  /* Revoke preview object URL on cleanup */
  useEffect(() => {
    return () => {
      if (avatarPreview && avatarPreview.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  useEffect(() => {
    if (tab !== "orders" || !isAuthenticated) return;
    const loadOrders = async () => {
      try {
        setLoadingOrders(true);
        const json = await authFetch("/api/users/orders");
        setOrders(Array.isArray(json.data) ? json.data : []);
      } catch (err) {
        setMsg({ type: "error", text: err.message });
      } finally {
        setLoadingOrders(false);
      }
    };
    loadOrders();
  }, [tab, isAuthenticated, authFetch]);

  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 3200);
    return () => clearTimeout(t);
  }, [msg]);

  const switchTab = (id) => {
    setTab(id);
    setMsg(null);
    setSearchParams({ tab: id });
  };

  /* ---------- PROFILE ---------- */
  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMsg({ type: "error", text: "Please select a valid image file." });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMsg({ type: "error", text: "Profile photo must be 5 MB or smaller." });
      return;
    }
    if (avatarPreview && avatarPreview.startsWith("blob:")) {
      URL.revokeObjectURL(avatarPreview);
    }
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setAvatarRemoved(false);
    e.target.value = "";
  };

  const handleRemoveAvatar = () => {
    if (avatarPreview && avatarPreview.startsWith("blob:")) {
      URL.revokeObjectURL(avatarPreview);
    }
    setAvatarFile(null);
    setAvatarPreview("");
    setAvatarRemoved(true);
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      const fd = new FormData();
      fd.append("name", profile.name.trim());
      fd.append("email", profile.email.trim());
      fd.append("phone", profile.phone.trim());
      if (avatarFile) {
        fd.append("avatar", avatarFile);
      } else if (avatarRemoved) {
        fd.append("avatar", "");
      }

      const res = await fetch(`${API_BASE}/api/users/profile`, {
        method: "PUT",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update profile.");
      }

      setUser(json.data);
      localStorage.setItem("sm_user_data", JSON.stringify(json.data));
      setAvatarFile(null);
      setAvatarRemoved(false);
      setAvatarPreview(resolveAvatar(API_BASE, json.data.avatar || ""));
      setMsg({ type: "success", text: "Profile updated successfully." });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSavingProfile(false);
    }
  };

  /* ---------- ADDRESSES ---------- */
  const openAddAddress = () => {
    setEditingAddrId(null);
    setAddrForm({
      ...EMPTY_ADDR,
      fullName: user?.name || "",
      phone: user?.phone || "",
    });
    setShowAddrForm(true);
  };

  const openEditAddress = (addr) => {
    setEditingAddrId(addr._id);
    setAddrForm({
      label: addr.label || "Home",
      fullName: addr.fullName || "",
      phone: addr.phone || "",
      street: addr.street || "",
      city: addr.city || "",
      state: addr.state || "Odisha",
      pincode: addr.pincode || "",
      isDefault: Boolean(addr.isDefault),
    });
    setShowAddrForm(true);
  };

  const saveAddress = async (e) => {
    e.preventDefault();
    try {
      setSavingAddr(true);
      const path = editingAddrId
        ? `/api/addresses/${editingAddrId}`
        : "/api/addresses";
      await authFetch(path, {
        method: editingAddrId ? "PUT" : "POST",
        body: JSON.stringify(addrForm),
      });
      const listJson = await authFetch("/api/addresses");
      setAddresses(Array.isArray(listJson.data) ? listJson.data : []);
      setShowAddrForm(false);
      setEditingAddrId(null);
      setMsg({
        type: "success",
        text: editingAddrId ? "Address updated." : "Address saved to database.",
      });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSavingAddr(false);
    }
  };

  const deleteAddress = async (addressId) => {
    try {
      await authFetch(`/api/addresses/${addressId}`, {
        method: "DELETE",
      });
      const listJson = await authFetch("/api/addresses");
      setAddresses(Array.isArray(listJson.data) ? listJson.data : []);
      setMsg({ type: "success", text: "Address removed." });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  const handleRetryOrderPayment = async (order, e) => {
    e.stopPropagation();
    try {
      setPayingOrderId(order._id);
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
            setMsg({ type: "success", text: `Payment successful for ${order.orderId}!` });
            const json = await authFetch("/api/users/orders");
            setOrders(Array.isArray(json.data) ? json.data : []);
          } catch (err) {
            setMsg({ type: "error", text: err.message });
          } finally {
            setPayingOrderId(null);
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
          setPayingOrderId(null);
          setMsg({ type: "error", text: "Payment failed. Please try again." });
          const json = await authFetch("/api/users/orders");
          setOrders(Array.isArray(json.data) ? json.data : []);
        },
        onDismiss: () => setPayingOrderId(null),
      });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
      setPayingOrderId(null);
    }
  };

  /* ---------- RESET PASSWORD ---------- */
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (passwords.newPassword.length < 8) {
      setMsg({ type: "error", text: "New password must be at least 8 characters." });
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setMsg({ type: "error", text: "New password and confirm password must match." });
      return;
    }
    try {
      setSavingPass(true);
      await authFetch("/api/users/reset-password", {
        method: "PUT",
        body: JSON.stringify(passwords),
      });
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setMsg({ type: "success", text: "Password updated successfully." });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSavingPass(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (loading || !user) {
    return (
      <section className="ac-page">
        <div className="ac-wrap">
          <div className="ac-card">Loading account...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="ac-page">
      <div className="ac-wrap">
        <div className="ac-layout">
          {/* LEFT TAB SIDEBAR */}
          <aside className="ac-sidebar">
            <div className="ac-user-box">
              <span className="ac-avatar">
                {user.avatar ? (
                  <img src={resolveAvatar(API_BASE, user.avatar)} alt={user.name} />
                ) : (
                  (user.name || "U").charAt(0).toUpperCase()
                )}
              </span>
              <div>
                <strong>{user.name}</strong>
                <small>{user.email}</small>
              </div>
            </div>

            <nav className="ac-tabs" aria-label="Account navigation">
              {TABS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={tab === item.id ? "is-active" : ""}
                    onClick={() => switchTab(item.id)}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button type="button" className="ac-logout" onClick={handleLogout}>
                <LogOut size={17} />
                <span>Logout</span>
              </button>
            </nav>
          </aside>

          {/* RIGHT CONTENT */}
          <main className="ac-content">
            {msg && (
              <div className={`ac-msg is-${msg.type}`} role="status">
                {msg.type === "success" && <CheckCircle2 size={16} />}
                <span>{msg.text}</span>
              </div>
            )}

            {/* MY PROFILE */}
            {tab === "profile" && (
              <div className="ac-card">
                <h2>My Profile</h2>
                <p className="ac-sub">Manage your personal contact information.</p>

                <form className="ac-form" onSubmit={saveProfile}>
                  <div className="ac-photo-row">
                    <div className="ac-photo-preview">
                      {avatarPreview ? (
                        <img src={avatarPreview} alt="Profile" />
                      ) : (
                        <span>{(user.name || "U").charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="ac-photo-actions">
                      <strong>Profile Picture</strong>
                      <small>JPG, PNG, WEBP or GIF • Max 5 MB</small>
                      <input
                        ref={avatarInputRef}
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={handleAvatarChange}
                      />
                      <div className="ac-btn-row">
                        <button
                          type="button"
                          className="ac-secondary ac-photo-btn"
                          onClick={() => avatarInputRef.current?.click()}
                        >
                          <Camera size={14} />
                          <span>{avatarPreview ? "Change Photo" : "Upload Photo"}</span>
                        </button>
                        {avatarPreview && (
                          <button
                            type="button"
                            className="ac-secondary ac-photo-btn is-danger"
                            onClick={handleRemoveAvatar}
                          >
                            <Trash2 size={14} />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="ac-grid">
                    <label className="ac-field">
                      <span>Full Name</span>
                      <input
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        required
                      />
                    </label>
                    <label className="ac-field">
                      <span>Email Address</span>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        required
                      />
                    </label>
                    <label className="ac-field ac-full">
                      <span>Phone Number</span>
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                      />
                    </label>
                  </div>
                  <button type="submit" className="ac-primary" disabled={savingProfile}>
                    {savingProfile ? "Saving..." : "Save Profile"}
                  </button>
                </form>
              </div>
            )}

            {/* ADDRESS */}
            {tab === "address" && (
              <div className="ac-card">
                <div className="ac-card-head">
                  <div>
                    <h2>Saved Addresses</h2>
                    <p className="ac-sub">Manage delivery addresses for faster checkout.</p>
                  </div>
                  {!showAddrForm && (
                    <button type="button" className="ac-primary ac-sm" onClick={openAddAddress}>
                      <Plus size={15} />
                      <span>Add Address</span>
                    </button>
                  )}
                </div>

                {showAddrForm && (
                  <form className="ac-addr-form" onSubmit={saveAddress}>
                    <div className="ac-grid">
                      <label className="ac-field">
                        <span>Label</span>
                        <select
                          value={addrForm.label}
                          onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                        >
                          <option value="Home">Home</option>
                          <option value="Office">Office</option>
                          <option value="Other">Other</option>
                        </select>
                      </label>
                      <label className="ac-field">
                        <span>Full Name</span>
                        <input
                          value={addrForm.fullName}
                          onChange={(e) => setAddrForm({ ...addrForm, fullName: e.target.value })}
                          required
                        />
                      </label>
                      <label className="ac-field">
                        <span>Phone</span>
                        <input
                          value={addrForm.phone}
                          onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                          required
                        />
                      </label>
                      <label className="ac-field">
                        <span>Pincode</span>
                        <input
                          value={addrForm.pincode}
                          onChange={(e) => setAddrForm({ ...addrForm, pincode: e.target.value })}
                          required
                        />
                      </label>
                      <label className="ac-field ac-full">
                        <span>Street Address</span>
                        <input
                          value={addrForm.street}
                          onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })}
                          placeholder="House no., street, landmark"
                          required
                        />
                      </label>
                      <label className="ac-field">
                        <span>City</span>
                        <input
                          value={addrForm.city}
                          onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                          required
                        />
                      </label>
                      <label className="ac-field">
                        <span>State</span>
                        <input
                          value={addrForm.state}
                          onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })}
                          required
                        />
                      </label>
                    </div>

                    <label className="ac-check">
                      <input
                        type="checkbox"
                        checked={addrForm.isDefault}
                        onChange={(e) =>
                          setAddrForm({ ...addrForm, isDefault: e.target.checked })
                        }
                      />
                      <span>Set as default delivery address</span>
                    </label>

                    <div className="ac-btn-row">
                      <button type="submit" className="ac-primary" disabled={savingAddr}>
                        {savingAddr ? "Saving..." : editingAddrId ? "Update Address" : "Save Address"}
                      </button>
                      <button
                        type="button"
                        className="ac-secondary"
                        onClick={() => setShowAddrForm(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {addresses.length === 0 && !showAddrForm ? (
                  <div className="ac-empty">No saved addresses yet. Add one for quick checkout.</div>
                ) : (
                  <div className="ac-addr-list">
                    {addresses.map((addr) => (
                      <div className="ac-addr-item" key={addr._id}>
                        <div className="ac-addr-top">
                          <span className="ac-pill">{addr.label}</span>
                          {addr.isDefault && <span className="ac-pill is-gold">Default</span>}
                        </div>
                        <strong>{addr.fullName}</strong>
                        <p>
                          {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                        </p>
                        <small>Phone: {addr.phone}</small>
                        <div className="ac-addr-actions">
                          <button type="button" onClick={() => openEditAddress(addr)}>
                            <Pencil size={13} /> Edit
                          </button>
                          <button
                            type="button"
                            className="is-danger"
                            onClick={() => deleteAddress(addr._id)}
                          >
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* MY ORDERS */}
            {tab === "orders" && (
              <div className="ac-card">
                <h2>My Orders</h2>
                <p className="ac-sub">Track all orders placed from your account.</p>

                {loadingOrders ? (
                  <div className="ac-empty">Loading orders...</div>
                ) : orders.length === 0 ? (
                  <div className="ac-empty">
                    You have not placed any orders yet.
                  </div>
                ) : (
                  <div className="ac-order-list">
                    {orders.map((order) => {
                      const needsPay =
                        ["Failed", "Pending", "Unpaid"].includes(order.paymentStatus) &&
                        order.status !== "Cancelled";
                      const imgUrl = resolveAvatar(API_BASE, order.image || "");

                      return (
                        <article
                          className="ac-order-card"
                          key={order._id}
                          onClick={() => navigate(`/order/${order._id}`)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") navigate(`/order/${order._id}`);
                          }}
                        >
                          <div className="ac-order-card-head">
                            <div className="ac-order-id-wrap">
                              <strong>{order.orderId}</strong>
                              <span className="ac-order-date">
                                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            </div>

                            <div className="ac-order-badges">
                              <span
                                className={`ac-status is-${String(order.status).toLowerCase()}`}
                              >
                                {order.status}
                              </span>
                              <span
                                className={`ac-pay-pill is-${String(
                                  order.paymentStatus
                                ).toLowerCase()}`}
                              >
                                {order.paymentStatus}
                              </span>
                            </div>
                          </div>

                          <div className="ac-order-card-body">
                            <div className="ac-order-thumb">
                              {imgUrl ? (
                                <img src={imgUrl} alt={order.product} />
                              ) : (
                                <Package size={22} />
                              )}
                            </div>

                            <div className="ac-order-info">
                              <h3>{order.product}</h3>
                              <small>Qty: {order.quantity} • {order.payment}</small>
                            </div>

                            <div className="ac-order-price">
                              <small>Total</small>
                              <strong>{formatINR(order.totalAmount)}</strong>
                            </div>
                          </div>

                          <div className="ac-order-card-foot">
                            <span className="ac-order-link">View Order Details →</span>

                            {needsPay && (
                              <button
                                type="button"
                                className="ac-pay-btn"
                                disabled={payingOrderId === order._id}
                                onClick={(e) => handleRetryOrderPayment(order, e)}
                              >
                                <CreditCard size={14} />
                                <span>
                                  {payingOrderId === order._id ? "Opening..." : "Pay Now"}
                                </span>
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* RESET PASSWORD */}
            {tab === "password" && (
              <div className="ac-card">
                <h2>Reset Password</h2>
                <p className="ac-sub">Keep your account secure with a strong password.</p>

                <form className="ac-form" onSubmit={handleResetPassword}>
                  <div className="ac-grid">
                    <label className="ac-field ac-full">
                      <span>Current Password</span>
                      <input
                        type="password"
                        value={passwords.currentPassword}
                        onChange={(e) =>
                          setPasswords({ ...passwords, currentPassword: e.target.value })
                        }
                        required
                      />
                    </label>
                    <label className="ac-field">
                      <span>New Password</span>
                      <input
                        type="password"
                        value={passwords.newPassword}
                        onChange={(e) =>
                          setPasswords({ ...passwords, newPassword: e.target.value })
                        }
                        placeholder="Minimum 8 characters"
                        required
                      />
                    </label>
                    <label className="ac-field">
                      <span>Confirm Password</span>
                      <input
                        type="password"
                        value={passwords.confirmPassword}
                        onChange={(e) =>
                          setPasswords({ ...passwords, confirmPassword: e.target.value })
                        }
                        required
                      />
                    </label>
                  </div>
                  <button type="submit" className="ac-primary" disabled={savingPass}>
                    {savingPass ? "Updating..." : "Update Password"}
                  </button>
                </form>
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
}
