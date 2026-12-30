
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  ChevronRight,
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
} from "lucide-react";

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
  const { pathname } = useLocation();

  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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

            {/* BOOK NOW */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lux-cta"
            >
              <span>Book Now</span>
              <ArrowRight size={16} />
            </a>

            {/* LOGIN */}
            <Link
              to="/login"
              className="lux-login"
              onClick={closeMenu}
            >
              <LogIn size={17} />
              <span>Login</span>
            </Link>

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
