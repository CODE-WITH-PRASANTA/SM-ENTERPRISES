import React, { useState } from "react";
import {
  UserRound,
  Store,
  ShieldCheck,
  Bell,
  Palette,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
  Sun,
  Moon,
  Monitor,
  Check,
} from "lucide-react";

import { getSavedTheme, applyTheme } from "../themeModes/themeModes";
import "./Settings.css";
const TABS = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "store", label: "Store", icon: Store },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
];

const MODES = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

const ACCENTS = [
  { id: "sky", label: "Sky blue", color: "#0ea5e9" },
  { id: "teal", label: "Teal", color: "#14b8a6" },
  { id: "indigo", label: "Indigo", color: "#6366f1" },
  { id: "orange", label: "Orange", color: "#f97316" },
];

const NOTIFY_OPTIONS = [
  { key: "newOrder", title: "New order", text: "Get alerted when a new order is placed." },
  { key: "lowStock", title: "Low stock", text: "Get alerted when a product is running low." },
  { key: "orderDelivered", title: "Order delivered", text: "Get alerted when an order is delivered." },
  { key: "emailSummary", title: "Daily email summary", text: "Receive a daily summary of orders by email." },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const [theme, setTheme] = useState(getSavedTheme);

  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@smenterprises.com",
    phone: "",
    role: "Administrator",
  });

  const [store, setStore] = useState({
    storeName: "SM Enterprises",
    supportEmail: "",
    supportPhone: "",
    gst: "",
    currency: "INR",
    address: "",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const [notify, setNotify] = useState({
    newOrder: true,
    lowStock: true,
    orderDelivered: false,
    emailSummary: false,
  });

  const handleChange = (setter) => (event) => {
    const { name, value } = event.target;
    setter((prev) => ({ ...prev, [name]: value }));
  };

  const toggleNotify = (key) =>
    setNotify((prev) => ({ ...prev, [key]: !prev[key] }));

  /* theme changes apply instantly */
  const changeMode = (mode) => {
    const next = { ...theme, mode };
    setTheme(next);
    applyTheme(next);
  };

  const changeAccent = (accent) => {
    const next = { ...theme, accent };
    setTheme(next);
    applyTheme(next);
  };

  const showSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setError("");

    if (activeTab === "security") {
      if (!passwords.current || !passwords.next) {
        setError("Please fill in all password fields.");
        return;
      }
      if (passwords.next.length < 8) {
        setError("New password must be at least 8 characters.");
        return;
      }
      if (passwords.next !== passwords.confirm) {
        setError("New password and confirm password do not match.");
        return;
      }
      setPasswords({ current: "", next: "", confirm: "" });
    }

    // TODO: call your API here with profile / store / passwords / notify
    showSaved();
  };

  return (
    <>
      <h1 className="sxa-page-title">Settings</h1>

      <div className="st-wrap">
        {/* ---------- tabs ---------- */}
        <div className="st-tabs" role="tablist" aria-label="Settings sections">
          {TABS.map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`st-tab ${activeTab === tab.id ? "is-active" : ""}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setError("");
                }}
              >
                <TabIcon size={17} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ---------- panel ---------- */}
        <form className="st-card" onSubmit={handleSave} key={activeTab}>
          {/* PROFILE */}
          {activeTab === "profile" && (
            <>
              <div className="st-head">
                <h3>Profile</h3>
                <p>Your personal details shown in the admin panel.</p>
              </div>

              <div className="st-grid">
                <div>
                  <label className="st-label" htmlFor="name">Full name</label>
                  <input
                    id="name"
                    name="name"
                    className="st-input"
                    value={profile.name}
                    onChange={handleChange(setProfile)}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="st-label" htmlFor="role">Role</label>
                  <input
                    id="role"
                    name="role"
                    className="st-input"
                    value={profile.role}
                    disabled
                  />
                </div>

                <div>
                  <label className="st-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="st-input"
                    value={profile.email}
                    onChange={handleChange(setProfile)}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="st-label" htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="st-input"
                    value={profile.phone}
                    onChange={handleChange(setProfile)}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </>
          )}

          {/* STORE */}
          {activeTab === "store" && (
            <>
              <div className="st-head">
                <h3>Store details</h3>
                <p>Business information used on invoices and your website.</p>
              </div>

              <div className="st-grid">
                <div>
                  <label className="st-label" htmlFor="storeName">Store name</label>
                  <input
                    id="storeName"
                    name="storeName"
                    className="st-input"
                    value={store.storeName}
                    onChange={handleChange(setStore)}
                  />
                </div>

                <div>
                  <label className="st-label" htmlFor="currency">Currency</label>
                  <select
                    id="currency"
                    name="currency"
                    className="st-select"
                    value={store.currency}
                    onChange={handleChange(setStore)}
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>

                <div>
                  <label className="st-label" htmlFor="supportEmail">Support email</label>
                  <input
                    id="supportEmail"
                    name="supportEmail"
                    type="email"
                    className="st-input"
                    value={store.supportEmail}
                    onChange={handleChange(setStore)}
                    placeholder="support@example.com"
                  />
                </div>

                <div>
                  <label className="st-label" htmlFor="supportPhone">Support phone</label>
                  <input
                    id="supportPhone"
                    name="supportPhone"
                    type="tel"
                    className="st-input"
                    value={store.supportPhone}
                    onChange={handleChange(setStore)}
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="st-full">
                  <label className="st-label" htmlFor="gst">GST number</label>
                  <input
                    id="gst"
                    name="gst"
                    className="st-input"
                    value={store.gst}
                    onChange={handleChange(setStore)}
                    placeholder="22AAAAA0000A1Z5"
                  />
                </div>

                <div className="st-full">
                  <label className="st-label" htmlFor="address">Address</label>
                  <textarea
                    id="address"
                    name="address"
                    className="st-textarea"
                    value={store.address}
                    onChange={handleChange(setStore)}
                    placeholder="Shop address"
                  />
                </div>
              </div>
            </>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <>
              <div className="st-head">
                <h3>Change password</h3>
                <p>Use at least 8 characters.</p>
              </div>

              <div className="st-grid">
                <div className="st-full">
                  <label className="st-label" htmlFor="current">Current password</label>
                  <div className="st-pass">
                    <input
                      id="current"
                      name="current"
                      type={showPass ? "text" : "password"}
                      className="st-input"
                      value={passwords.current}
                      onChange={handleChange(setPasswords)}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="st-pass-btn"
                      onClick={() => setShowPass((s) => !s)}
                      aria-label={showPass ? "Hide passwords" : "Show passwords"}
                    >
                      {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="st-label" htmlFor="next">New password</label>
                  <input
                    id="next"
                    name="next"
                    type={showPass ? "text" : "password"}
                    className="st-input"
                    value={passwords.next}
                    onChange={handleChange(setPasswords)}
                    autoComplete="new-password"
                  />
                </div>

                <div>
                  <label className="st-label" htmlFor="confirm">Confirm password</label>
                  <input
                    id="confirm"
                    name="confirm"
                    type={showPass ? "text" : "password"}
                    className="st-input"
                    value={passwords.confirm}
                    onChange={handleChange(setPasswords)}
                    autoComplete="new-password"
                  />
                </div>
              </div>

              {error && <div className="st-alert-error">{error}</div>}
            </>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <>
              <div className="st-head">
                <h3>Notifications</h3>
                <p>Choose what you want to be notified about.</p>
              </div>

              <div className="st-switch-list">
                {NOTIFY_OPTIONS.map((opt) => (
                  <div className="st-switch-row" key={opt.key}>
                    <div className="st-switch-text">
                      <strong>{opt.title}</strong>
                      <span>{opt.text}</span>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={notify[opt.key]}
                      aria-label={opt.title}
                      className={`st-switch ${notify[opt.key] ? "is-on" : ""}`}
                      onClick={() => toggleNotify(opt.key)}
                    >
                      <span className="st-switch-knob" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* APPEARANCE */}
          {activeTab === "appearance" && (
            <>
              <div className="st-head">
                <h3>Appearance</h3>
                <p>Changes apply instantly and are remembered on this device.</p>
              </div>

              <div className="st-sub">Theme mode</div>
              <div className="st-options">
                {MODES.map((m) => {
                  const ModeIcon = m.icon;
                  const on = theme.mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      className={`st-option ${on ? "is-on" : ""}`}
                      onClick={() => changeMode(m.id)}
                      aria-pressed={on}
                    >
                      <ModeIcon size={22} />
                      <span>{m.label}</span>
                      {on && (
                        <span className="st-option-check">
                          <Check size={13} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="st-sub">Accent color</div>
              <div className="st-accents">
                {ACCENTS.map((a) => {
                  const on = theme.accent === a.id;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      className={`st-accent ${on ? "is-on" : ""}`}
                      onClick={() => changeAccent(a.id)}
                      aria-pressed={on}
                      aria-label={a.label}
                      title={a.label}
                    >
                      <span className="st-swatch" style={{ background: a.color }}>
                        {on && <Check size={16} />}
                      </span>
                      <span className="st-accent-name">{a.label}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* ---------- footer (not needed on Appearance) ---------- */}
          {activeTab !== "appearance" && (
            <div className="st-foot">
              {saved && (
                <span className="st-saved">
                  <CheckCircle2 size={17} />
                  Changes saved
                </span>
              )}

              <button type="submit" className="st-btn">
                <Save size={17} />
                Save changes
              </button>
            </div>
          )}
        </form>
      </div>
    </>
  );
};

export default Settings;