import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  UserRound,
} from "lucide-react";

import "./Topbar.css";
import { useAdminAuth } from "../../context/AdminAuthContext";

/* Sample notifications. Replace with data from your API. */
const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    icon: ShoppingCart,
    title: "New order received",
    message: "A new order for a kitchen chimney was just placed.",
    time: "Just now",
    unread: true,
  },
  {
    id: 2,
    icon: Package,
    title: "Low stock alert",
    message: "Black glass chimney 60 cm is running low on stock.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    icon: ShoppingCart,
    title: "Order delivered",
    message: "An order was marked as delivered.",
    time: "Yesterday",
    unread: false,
  },
];

const Topbar = ({
  toggleSidebar,
  isCollapsed = false,
  isMobileOpen = false,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { admin, logout } = useAdminAuth();

  /* ---------- state ---------- */
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  /* ---------- close dropdowns on outside click ---------- */
  useEffect(() => {
    const onPointerDown = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, []);

  /* ---------- close everything on route change ---------- */
  useEffect(() => {
    setNotifOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  /* ---------- notifications ---------- */
  const markAllRead = () =>
    setNotifications((list) => list.map((n) => ({ ...n, unread: false })));

  const readOne = (id) =>
    setNotifications((list) =>
      list.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );

  /* ---------- dropdown toggles ---------- */
  const toggleNotif = () => {
    setNotifOpen((open) => !open);
    setProfileOpen(false);
  };

  const toggleProfile = () => {
    setProfileOpen((open) => !open);
    setNotifOpen(false);
  };

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sxa-topbar">
      {/* ================= LEFT ================= */}
      <div className="sxa-topbar-left">
        <button
          type="button"
          className={`sxa-toggle ${isCollapsed ? "is-collapsed" : ""}`}
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          aria-expanded={isMobileOpen || !isCollapsed}
          title="Toggle sidebar"
        >
          <span className="sxa-burger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* ================= RIGHT ================= */}
      <div className="sxa-topbar-right">
        {/* ---------- notifications ---------- */}
        <div className="sxa-dropdown" ref={notifRef}>
          <button
            type="button"
            className={`sxa-icon-btn ${notifOpen ? "is-active" : ""}`}
            onClick={toggleNotif}
            aria-label="Notifications"
            aria-expanded={notifOpen}
          >
            <Bell size={19} strokeWidth={1.9} />
            {unreadCount > 0 && (
              <span className="sxa-badge">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="sxa-pop sxa-notif-pop">
              <div className="sxa-notif-head">
                <div>
                  <h3>Notifications</h3>
                  <span>
                    {unreadCount > 0
                      ? `${unreadCount} unread`
                      : "You're all caught up"}
                  </span>
                </div>

                <button
                  type="button"
                  className="sxa-link-btn"
                  onClick={markAllRead}
                  disabled={unreadCount === 0}
                >
                  Mark all read
                </button>
              </div>

              <div className="sxa-notif-list">
                {notifications.length > 0 ? (
                  notifications.map((item) => {
                    const ItemIcon = item.icon;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`sxa-notif-item ${
                          item.unread ? "is-unread" : ""
                        }`}
                        onClick={() => readOne(item.id)}
                      >
                        <span className="sxa-notif-icon">
                          <ItemIcon size={17} />
                        </span>

                        <span className="sxa-notif-body">
                          <strong>{item.title}</strong>
                          <span>{item.message}</span>
                          <small>{item.time}</small>
                        </span>

                        {item.unread && <span className="sxa-unread-dot" />}
                      </button>
                    );
                  })
                ) : (
                  <div className="sxa-pop-empty">
                    <Bell size={22} />
                    <span>No notifications</span>
                  </div>
                )}
              </div>

              <Link
                to="/admin/orders"
                className="sxa-notif-foot"
                onClick={() => setNotifOpen(false)}
              >
                View all orders
              </Link>
            </div>
          )}
        </div>

        {/* ---------- profile ---------- */}
        <div className="sxa-dropdown" ref={profileRef}>
          <button
            type="button"
            className={`sxa-profile-btn ${profileOpen ? "is-active" : ""}`}
            onClick={toggleProfile}
            aria-expanded={profileOpen}
            aria-label="Admin profile"
          >
            <span className="sxa-avatar">
              <UserRound size={19} />
            </span>

            <span className="sxa-profile-info">
              <span className="sxa-profile-name">{admin?.name || "Admin"}</span>
              <span className="sxa-profile-role">Administrator</span>
            </span>

            <ChevronDown size={16} className="sxa-profile-chevron" />
          </button>

          {profileOpen && (
            <div className="sxa-pop sxa-profile-pop">
              <div className="sxa-profile-head">
                <span className="sxa-avatar sxa-avatar-lg">
                  <UserRound size={23} />
                </span>

                <span className="sxa-profile-info">
                  <strong>{admin?.name || "Admin"}</strong>
                  <small>{admin?.email || "Administrator"}</small>
                </span>
              </div>

              <div className="sxa-divider" />

              <Link
                to="/admin/settings"
                className="sxa-menu-item"
                onClick={() => setProfileOpen(false)}
              >
                <Settings size={17} />
                <span>Settings</span>
              </Link>

              <button
                type="button"
                className="sxa-menu-item is-danger"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;