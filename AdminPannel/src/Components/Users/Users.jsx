import React, { useEffect, useMemo, useState } from "react";
import {
  Users as UsersIcon,
  UserCheck,
  ShieldCheck,
  ShoppingBag,
  Search,
  Eye,
  Trash2,
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  AlertTriangle,
  Package,
  RefreshCw,
} from "lucide-react";
import "./Users.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const USERS_API = `${API_BASE}/api/users`;

const resolveAvatar = (url = "") => {
  if (!url) return "";
  if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
  return url;
};

const formatINR = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (date) => {
  if (!date) return "—";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function UserAvatar({ user, size = "sm" }) {
  const [failed, setFailed] = useState(false);
  const src = resolveAvatar(user?.avatar || "");

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <span className={`usr-avatar ${size === "lg" ? "is-lg" : ""}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={user?.name || "User"}
          onError={() => setFailed(true)}
        />
      ) : (
        (user?.name || "U").charAt(0).toUpperCase()
      )}
    </span>
  );
}

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [toast, setToast] = useState("");

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch(USERS_API);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load users.");
      }
      setUsers(Array.isArray(json.data) ? json.data : []);
    } catch (err) {
      setToast(err.message || "Unable to connect to backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const openDetails = async (user) => {
    setDetailOpen(true);
    setDetailLoading(true);
    setDetailData({ user, addresses: [], orders: [] });
    try {
      const res = await fetch(`${USERS_API}/${user._id}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load user details.");
      }
      setDetailData(json.data);
    } catch (err) {
      setToast(err.message || "Unable to load user details.");
    } finally {
      setDetailLoading(false);
    }
  };

  const closeDetails = () => {
    setDetailOpen(false);
    setDetailData(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      const res = await fetch(`${USERS_API}/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete user.");
      }
      setUsers((prev) => prev.filter((u) => u._id !== deleteTarget._id));
      setToast(`"${deleteTarget.name}" deleted successfully.`);
      setDeleteTarget(null);
    } catch (err) {
      setToast(err.message || "Unable to delete user.");
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchesRole = roleFilter === "All" || u.role === roleFilter;
      const matchesSearch =
        !q ||
        [u.name, u.email, u.phone].some((val) =>
          String(val || "").toLowerCase().includes(q)
        );
      return matchesRole && matchesSearch;
    });
  }, [users, search, roleFilter]);

  const customerCount = users.filter((u) => u.role === "user").length;
  const adminCount = users.filter((u) => u.role === "admin").length;
  const totalOrders = users.reduce((sum, u) => sum + Number(u.orderCount || 0), 0);

  return (
    <div className="usr-page">
      {/* HEADER */}
      <header className="usr-head">
        <div className="usr-head-main">
          <span className="usr-head-icon">
            <UsersIcon size={24} />
          </span>
          <div>
            <h1>Users</h1>
            <p>View registered customers, saved addresses, and order activity.</p>
          </div>
        </div>

        <button
          type="button"
          className="usr-refresh-btn"
          onClick={fetchUsers}
          disabled={loading}
        >
          <RefreshCw size={15} className={loading ? "is-spin" : ""} />
          <span>Refresh</span>
        </button>
      </header>

      {/* STATS */}
      <div className="usr-stats">
        <div className="usr-stat">
          <span className="usr-stat-icon is-blue">
            <UsersIcon size={20} />
          </span>
          <div>
            <small>Total Users</small>
            <strong>{users.length}</strong>
          </div>
        </div>

        <div className="usr-stat">
          <span className="usr-stat-icon is-sky">
            <UserCheck size={20} />
          </span>
          <div>
            <small>Customers</small>
            <strong>{customerCount}</strong>
          </div>
        </div>

        <div className="usr-stat">
          <span className="usr-stat-icon is-navy">
            <ShieldCheck size={20} />
          </span>
          <div>
            <small>Admins</small>
            <strong>{adminCount}</strong>
          </div>
        </div>

        <div className="usr-stat">
          <span className="usr-stat-icon is-green">
            <ShoppingBag size={20} />
          </span>
          <div>
            <small>Total Orders</small>
            <strong>{totalOrders}</strong>
          </div>
        </div>
      </div>

      {/* TABLE PANEL */}
      <section className="usr-panel">
        <div className="usr-toolbar">
          <div className="usr-search">
            <Search size={16} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email or phone..."
              aria-label="Search users"
            />
          </div>

          <select
            className="usr-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            aria-label="Filter by role"
          >
            <option value="All">All Roles</option>
            <option value="user">Customers</option>
            <option value="admin">Admins</option>
          </select>
        </div>

        {loading ? (
          <div className="usr-empty">
            <UsersIcon size={34} />
            <h3>Loading users...</h3>
            <p>Fetching registered accounts from database.</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="usr-empty">
            <UsersIcon size={34} />
            <h3>No users found</h3>
            <p>Users who register or login on the website will appear here.</p>
          </div>
        ) : (
          <div className="usr-table-wrap">
            <table className="usr-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Phone</th>
                  <th>Addresses</th>
                  <th>Orders</th>
                  <th>Spent</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className="usr-identity">
                        <UserAvatar user={user} />
                        <div className="usr-id-text">
                          <strong>{user.name}</strong>
                          <small>{user.email}</small>
                        </div>
                      </div>
                    </td>
                    <td>{user.phone || "—"}</td>
                    <td>
                      <span className="usr-num-pill">{user.addressCount || 0}</span>
                    </td>
                    <td>
                      <span className="usr-num-pill">{user.orderCount || 0}</span>
                    </td>
                    <td className="usr-spent">{formatINR(user.totalSpent)}</td>
                    <td className="usr-date">{formatDate(user.createdAt)}</td>
                    <td>
                      <div className="usr-actions">
                        <button
                          type="button"
                          className="usr-icon-btn is-view"
                          onClick={() => openDetails(user)}
                          title="View user details"
                          aria-label={`View ${user.name}`}
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          type="button"
                          className="usr-icon-btn is-del"
                          onClick={() => setDeleteTarget(user)}
                          title="Delete user"
                          aria-label={`Delete ${user.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* USER DETAILS MODAL */}
      {detailOpen && detailData && (
        <div className="usr-overlay" onClick={closeDetails}>
          <div
            className="usr-modal"
            role="dialog"
            aria-modal="true"
            aria-label="User details"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="usr-modal-head">
              <div className="usr-modal-user">
                <UserAvatar user={detailData.user} size="lg" />
                <div>
                  <h2>{detailData.user.name}</h2>
                  <span className={`usr-role is-${detailData.user.role || "user"}`}>
                    {detailData.user.role === "admin" ? "Admin" : "Customer"}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="usr-close"
                onClick={closeDetails}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </header>

            <div className="usr-modal-body">
              <div className="usr-contact-grid">
                <div>
                  <Mail size={15} />
                  <span>{detailData.user.email}</span>
                </div>
                <div>
                  <Phone size={15} />
                  <span>{detailData.user.phone || "Not provided"}</span>
                </div>
                <div>
                  <CalendarDays size={15} />
                  <span>Joined {formatDate(detailData.user.createdAt)}</span>
                </div>
              </div>

              {detailLoading ? (
                <p className="usr-muted">Loading addresses and orders...</p>
              ) : (
                <>
                  <div className="usr-section">
                    <h3>
                      <MapPin size={15} />
                      <span>Saved Addresses ({detailData.addresses.length})</span>
                    </h3>
                    {detailData.addresses.length === 0 ? (
                      <p className="usr-muted">No saved addresses yet.</p>
                    ) : (
                      <div className="usr-mini-list">
                        {detailData.addresses.map((addr) => (
                          <div className="usr-mini-card" key={addr._id}>
                            <div className="usr-mini-top">
                              <span className="usr-tag">{addr.label}</span>
                              {addr.isDefault && (
                                <span className="usr-tag is-gold">Default</span>
                              )}
                            </div>
                            <strong>{addr.fullName}</strong>
                            <small>
                              {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                            </small>
                            <small>Phone: {addr.phone}</small>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="usr-section">
                    <h3>
                      <Package size={15} />
                      <span>Orders ({detailData.orders.length})</span>
                    </h3>
                    {detailData.orders.length === 0 ? (
                      <p className="usr-muted">No orders placed yet.</p>
                    ) : (
                      <div className="usr-mini-list">
                        {detailData.orders.map((ord) => (
                          <div className="usr-mini-card" key={ord._id}>
                            <div className="usr-mini-top">
                              <strong>{ord.orderId}</strong>
                              <div className="usr-pill-row">
                                <span
                                  className={`usr-order-pill is-${String(
                                    ord.status
                                  ).toLowerCase()}`}
                                >
                                  {ord.status}
                                </span>
                                <span
                                  className={`usr-pay-pill is-${String(
                                    ord.paymentStatus
                                  ).toLowerCase()}`}
                                >
                                  {ord.paymentStatus}
                                </span>
                              </div>
                            </div>
                            <div className="usr-mini-mid">
                              <span>
                                {ord.product} × {ord.quantity}
                              </span>
                              <strong>{formatINR(ord.totalAmount)}</strong>
                            </div>
                            <small>
                              {ord.payment} • {formatDate(ord.createdAt)}
                            </small>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM MODAL */}
      {deleteTarget && (
        <div className="usr-overlay" onClick={() => setDeleteTarget(null)}>
          <div
            className="usr-modal usr-confirm"
            role="alertdialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="usr-confirm-body">
              <span className="usr-warn-icon">
                <AlertTriangle size={26} />
              </span>
              <h3>Delete "{deleteTarget.name}"?</h3>
              <p>This will remove the user account and all their saved addresses.</p>
            </div>
            <footer className="usr-confirm-foot">
              <button
                type="button"
                className="usr-btn-sec"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="usr-btn-del"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete User"}
              </button>
            </footer>
          </div>
        </div>
      )}

      {toast && (
        <div className="usr-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
