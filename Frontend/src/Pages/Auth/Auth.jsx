import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Droplets,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  UserRound,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./Auth.css";

const LOGO_URL =
  "https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/SM_ENTERPRISE_LOGO.png";

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, login, register } = useAuth();

  const redirectTo = location.state?.from || "/account";
  const notice = location.state?.message || "";

  const [mode, setMode] = useState("login"); // "login" | "register"
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register") {
      if (!form.name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (form.password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    try {
      setSubmitting(true);
      if (mode === "login") {
        await login(form.email.trim(), form.password);
      } else {
        await register({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          password: form.password,
        });
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="au-page">
      <div className="au-split-card">
        {/* ================= LEFT BRAND PANEL ================= */}
        <aside className="au-hero">
          <div className="au-hero-rings" aria-hidden="true" />

          <div className="au-brand-row">
            <span className="au-brand-circle">
              <img src={LOGO_URL} alt="SM Enterprise" />
            </span>
            <div>
              <strong>SM ENTERPRISE</strong>
              <small>WATER &amp; KITCHEN SOLUTIONS</small>
            </div>
          </div>

          <div className="au-hero-body">
            <span className="au-tagline">
              <Droplets size={13} />
              <span>PURITY. QUALITY. TRUST.</span>
            </span>

            <h2>
              Pure Water,
              <br />
              Expertly Delivered.
            </h2>

            <p>
              Shop domestic &amp; commercial RO purifiers, water coolers, and
              kitchen appliances, manage your saved addresses, and track every
              order from one unified account.
            </p>

            <div className="au-stats">
              <div>
                <strong>24/7</strong>
                <span>Service Support</span>
              </div>
              <div>
                <strong>All</strong>
                <span>Odisha Coverage</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Genuine Products</span>
              </div>
            </div>
          </div>

          <div className="au-secure-pill">
            <ShieldCheck size={14} />
            <span>Secure customer access</span>
          </div>
        </aside>

        {/* ================= RIGHT FORM PANEL ================= */}
        <div className="au-form-panel">
          <div className="au-form-head">
            <span className="au-user-orb">
              <UserRound size={24} />
            </span>

            <h1>{mode === "login" ? "Welcome back" : "Create account"}</h1>
            <p>
              {mode === "login"
                ? "Sign in to view your profile, orders, addresses, and checkout faster"
                : "Create your SM Enterprise account for seamless ordering"}
            </p>
          </div>

          {notice && <div className="au-notice">{notice}</div>}

          <div className="au-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              className={mode === "login" ? "is-active" : ""}
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              className={mode === "register" ? "is-active" : ""}
              onClick={() => {
                setMode("register");
                setError("");
              }}
            >
              Create Account
            </button>
          </div>

          <form className="au-form" onSubmit={handleSubmit}>
            {mode === "register" && (
              <div className="au-input-wrap">
                <User size={17} />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  required
                />
              </div>
            )}

            <div className="au-input-wrap">
              <Mail size={17} />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                aria-label="Email Address"
                required
              />
            </div>

            {mode === "register" && (
              <div className="au-input-wrap">
                <Phone size={17} />
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number (10 digits)"
                  aria-label="Phone Number"
                />
              </div>
            )}

            <div className="au-input-wrap">
              <Lock size={17} />
              <input
                type={showPass ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder={
                  mode === "register" ? "Password (min. 8 characters)" : "Password"
                }
                aria-label="Password"
                required
              />
              <button
                type="button"
                className="au-eye"
                onClick={() => setShowPass((v) => !v)}
                aria-label="Toggle password visibility"
              >
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {mode === "register" && (
              <div className="au-input-wrap">
                <Lock size={17} />
                <input
                  type={showPass ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  aria-label="Confirm Password"
                  required
                />
              </div>
            )}

            {mode === "login" && (
              <div className="au-options">
                <label className="au-remember">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className="au-link-btn"
                  onClick={() => {
                    setMode("register");
                    setError("");
                  }}
                >
                  New here? Register
                </button>
              </div>
            )}

            {error && (
              <p className="au-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="au-submit" disabled={submitting}>
              <span>
                {submitting
                  ? "Please wait..."
                  : mode === "login"
                  ? "Sign in to account"
                  : "Create account"}
              </span>
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="au-copyright">
            © 2026 SM ENTERPRISE. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
