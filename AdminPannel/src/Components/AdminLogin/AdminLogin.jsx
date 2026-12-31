import React, { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import logo from "../../assets/SM_ENTERPRISE_LOGO.png";
import { useAdminAuth } from "../../context/AdminAuthContext";
import "./AdminLogin.css";

const AdminLogin = () => {
  const { login, isAuthenticated, loading: authLoading } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = location.state?.from?.pathname || "/admin/dashboard";

  if (!authLoading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both admin email and password.");
      return;
    }

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="sxa-login-page">
      <div className="sxa-login-glow sxa-login-glow-1" aria-hidden="true" />
      <div className="sxa-login-glow sxa-login-glow-2" aria-hidden="true" />

      <div className="sxa-login-card">
        {/* Left Brand Panel */}
        <section className="sxa-login-brand">
          <div className="sxa-login-brand-top">
            <div className="sxa-login-logo-wrap">
              <img src={logo} alt="SM Enterprises" className="sxa-login-logo" />
            </div>
            <span className="sxa-login-pill">
              <Sparkles size={13} />
              Admin Console
            </span>
          </div>

          <div className="sxa-login-brand-body">
            <h1>Manage your store with confidence.</h1>
            <p>
              Control products, categories, service areas, customer orders, and
              enquiries from one unified dashboard built for SM Enterprises.
            </p>
          </div>

          <div className="sxa-login-brand-points">
            <div className="sxa-login-point">
              <span className="sxa-point-icon">
                <ShieldCheck size={16} />
              </span>
              <div>
                <strong>Protected Access</strong>
                <span>JWT-secured session validated on the server</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Form Panel */}
        <section className="sxa-login-form-panel">
          <div className="sxa-login-form-head">
            <h2>Welcome back</h2>
            <p>Sign in with your administrator credentials to continue.</p>
          </div>

          {error && (
            <div className="sxa-login-alert" role="alert">
              <AlertCircle size={17} />
              <span>{error}</span>
            </div>
          )}

          <form className="sxa-login-form" onSubmit={handleSubmit} noValidate>
            <div className="sxa-field">
              <label htmlFor="admin-email">Admin Email</label>
              <div className="sxa-input-wrap">
                <Mail size={17} className="sxa-input-icon" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  placeholder="admin@smenterprises.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  required
                />
              </div>
            </div>

            <div className="sxa-field">
              <label htmlFor="admin-password">Password</label>
              <div className="sxa-input-wrap">
                <Lock size={17} className="sxa-input-icon" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  required
                />
                <button
                  type="button"
                  className="sxa-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="sxa-login-submit"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="sxa-btn-spinner" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <p className="sxa-login-foot">
            Authorized personnel only · Credentials are managed via server{" "}
            <code>.env</code> configuration.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AdminLogin;
