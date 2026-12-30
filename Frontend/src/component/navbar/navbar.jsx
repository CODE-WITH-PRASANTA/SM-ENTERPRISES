
import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Home,
  Package,
  Wrench,
  MapPin,
  Droplets,
  Info,
  HelpCircle,
  Phone,
  MessageCircle,
  LogIn,
  LogOut,
  Heart,
  ShoppingCart,
  UserRound,
  KeyRound,
} from "lucide-react";

import { useShop } from "../../context/ShopContext";
import { useAuth } from "../../context/AuthContext";
import "./navbar.css";

const WHATSAPP_URL = `https://wa.me/919668738265?text=${encodeURIComponent(
  "Hello SM ENTERPRISE, I would like to book a service. Please share the details."
)}`;

const navLinks = [
  { title: "Home", path: "/", end: true, icon: Home },
  { title: "Products", path: "/products", icon: Package },
  { title: "Services", path: "/services", icon: Wrench },
  { title: "Service Areas", path: "/service-areas", icon: MapPin },
  { title: "Water Report", path: "/water-report", icon: Droplets },
  { title: "About", path: "/about", icon: Info },
  { title: "F&Q", path: "/faq", icon: HelpCircle },
  { title: "Contact", path: "/contact", icon: Phone },
];

const BREAKPOINT = 1180;

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { cartCount, wishlistCount } = useShop();
  const { API_BASE, user, isAuthenticated, logout } = useAuth();

  const firstName = (user?.name || "Account").trim().split(/\s+/)[0];
  const avatarUrl = user?.avatar
    ? user.avatar.startsWith("/uploads/")
      ? `${API_BASE}${user.avatar}`
      : user.avatar
    : "";

  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);

    const onResize = () =>
      window.innerWidth > BREAKPOINT && setMobileOpen(false);

    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div className={`lux-space ${scrolled ? "is-scrolled" : ""}`}>
        <header className="lux-bar">

          {/* BRAND LOGO */}
          <Link to="/" className="lux-brand" onClick={closeMenu}>
            <img
              src="https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/SM_ENTERPRISE_LOGO.png"
              alt="SM Enterprise Logo"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="lux-nav" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `lux-link ${isActive ? "is-active" : ""}`
                }
              >
                {item.title}
              </NavLink>
            ))}
          </nav>

          {/* HEADER ACTIONS */}
          <div className="lux-actions">

            {/* WISHLIST */}
            <Link
              to="/wishlist"
              className={`lux-icon-action ${pathname === "/wishlist" ? "is-active" : ""}`}
              aria-label={`Wishlist (${wishlistCount} items)`}
              title="Wishlist"
              onClick={closeMenu}
            >
              <Heart size={17} />
              {wishlistCount > 0 && (
                <span className="lux-icon-badge">{wishlistCount > 9 ? "9+" : wishlistCount}</span>
              )}
            </Link>

            {/* CART */}
            <Link
              to="/cart"
              className={`lux-icon-action ${pathname === "/cart" ? "is-active" : ""}`}
              aria-label={`Cart (${cartCount} items)`}
              title="Cart"
              onClick={closeMenu}
            >
              <ShoppingCart size={17} />
              {cartCount > 0 && (
                <span className="lux-icon-badge">{cartCount > 9 ? "9+" : cartCount}</span>
              )}
            </Link>

            {/* LOGIN / USER DROPDOWN */}
            {isAuthenticated ? (
              <div className="lux-user-menu" ref={userMenuRef}>
                <button
                  type="button"
                  className="lux-login lux-user-trigger"
                  onClick={() => setUserMenuOpen((o) => !o)}
                  aria-expanded={userMenuOpen}
                >
                  <span className="lux-user-avatar">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt={firstName} />
                    ) : (
                      firstName.charAt(0).toUpperCase()
                    )}
                  </span>
                  <span className="lux-user-name">{firstName}</span>
                  <ChevronDown size={14} />
                </button>

                {userMenuOpen && (
                  <div className="lux-user-drop" role="menu">
                    <Link to="/account?tab=profile" onClick={() => setUserMenuOpen(false)}>
                      <UserRound size={15} />
                      <span>My Profile</span>
                    </Link>
                    <Link to="/account?tab=address" onClick={() => setUserMenuOpen(false)}>
                      <MapPin size={15} />
                      <span>Address</span>
                    </Link>
                    <Link to="/account?tab=orders" onClick={() => setUserMenuOpen(false)}>
                      <Package size={15} />
                      <span>My Orders</span>
                    </Link>
                    <Link to="/account?tab=password" onClick={() => setUserMenuOpen(false)}>
                      <KeyRound size={15} />
                      <span>Reset Password</span>
                    </Link>
                    <div className="lux-user-sep" />
                    <button
                      type="button"
                      className="is-danger"
                      onClick={() => {
                        setUserMenuOpen(false);
                        logout();
                        navigate("/");
                      }}
                    >
                      <LogOut size={15} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="lux-login"
                onClick={closeMenu}
              >
                <LogIn size={17} />
                <span>Login</span>
              </Link>
            )}

            {/* MOBILE MENU */}
            <button
              type="button"
              className="lux-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={25} />
            </button>

          </div>
        </header>
      </div>

      {/* MOBILE OVERLAY */}
      <div
        className={`lux-overlay ${mobileOpen ? "show" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* MOBILE DRAWER */}
      <aside
        className={`lux-drawer ${mobileOpen ? "open" : ""}`}
        aria-hidden={!mobileOpen}
      >

        {/* DRAWER HEADER */}
        <div className="lux-drawer__top">
          <img
            src="https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/SM_ENTERPRISE_LOGO.png"
            alt="SM Enterprise Logo"
          />

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <X size={23} />
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <nav
          className="lux-drawer__body"
          aria-label="Mobile navigation"
        >
          {navLinks.map(({ title, path, end, icon: Icon }, index) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `lux-m-link ${isActive ? "is-active" : ""}`
              }
              style={{ "--i": index }}
            >
              <i>
                <Icon size={20} />
              </i>

              <span>{title}</span>

              <ChevronRight size={18} />
            </NavLink>
          ))}

          {/* MOBILE LOGIN */}
          <NavLink
            to="/login"
            onClick={closeMenu}
            className={({ isActive }) =>
              `lux-m-link lux-m-login ${isActive ? "is-active" : ""}`
            }
            style={{ "--i": navLinks.length }}
          >
            <i>
              <LogIn size={20} />
            </i>

            <span>Login</span>

            <ChevronRight size={18} />
          </NavLink>
        </nav>

        {/* DRAWER FOOTER */}
        <div className="lux-drawer__foot">

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="lux-m-cta"
            onClick={closeMenu}
          >
            <MessageCircle size={26} />

            <span>
              <small>Sales & Service on WhatsApp</small>
              Book Now
            </span>

            <ArrowRight size={22} />
          </a>

          <p>Pure Water. Healthier Tomorrow.</p>

        </div>
      </aside>
    </>
  );
};

export default Navbar;
