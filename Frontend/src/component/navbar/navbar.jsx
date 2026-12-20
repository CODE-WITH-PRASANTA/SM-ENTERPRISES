
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import LOGO from "../../assets/SM_ENTERPRISE_LOGO.png";
import "./navbar.css";

const navLinks = [
  { title: "Home", path: "/", end: true },
  { title: "Products", path: "/products" },
  { title: "Services", path: "/services" },
  { title: "Service Areas", path: "/service-areas" },
  { title: "Water Report", path: "/water-report" },
  { title: "About", path: "/about" },
  { title: "FAQ", path: "/faq" },
  { title: "Contact", path: "/contact" },
];

const BREAKPOINT = 1100;

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const closeAll = () => {
    setMobileOpen(false);
  };

  useEffect(() => {
    closeAll();
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closeAll();
    };

    const onResize = () => {
      if (window.innerWidth > BREAKPOINT) closeAll();
    };

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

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

  const linkClass = ({ isActive }) =>
    `lux-link ${isActive ? "is-active" : ""}`;

  return (
    <>
      <div className={`lux-space ${scrolled ? "is-scrolled" : ""}`}>
        <header className="lux-bar">

          {/* BRAND */}
          <Link
            to="/"
            className="lux-brand"
            onClick={closeAll}
            aria-label="SM Enterprises home"
          >
            <img src={LOGO} alt="SM Enterprises" />
          </Link>

          {/* DESKTOP NAV */}
          <nav className="lux-nav" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={linkClass}
              >
                {item.title}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP CTA */}
          <Link to="/book-service" className="lux-cta">
            <span>Book Service</span>
            <ArrowRight size={18} strokeWidth={2.2} />
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            className="lux-toggle"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X size={26} strokeWidth={1.8} />
            ) : (
              <Menu size={26} strokeWidth={1.8} />
            )}
          </button>

        </header>
      </div>

      {/* MOBILE OVERLAY */}
      <div
        className={`lux-overlay ${mobileOpen ? "show" : ""}`}
        onClick={closeAll}
        aria-hidden="true"
      />

      {/* MOBILE DRAWER */}
      <aside
        className={`lux-drawer ${mobileOpen ? "open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div className="lux-drawer__top">
          <img src={LOGO} alt="SM Enterprises" />

          <button
            type="button"
            onClick={closeAll}
            aria-label="Close menu"
          >
            <X size={24} strokeWidth={1.8} />
          </button>
        </div>

        {/* MOBILE NAV */}
        <nav className="lux-drawer__body" aria-label="Mobile navigation">
          {navLinks.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={closeAll}
              className={({ isActive }) =>
                `lux-m-link ${isActive ? "is-active" : ""}`
              }
              style={{ "--i": index }}
            >
              <em>{String(index + 1).padStart(2, "0")}</em>
              <span>{item.title}</span>
              <ArrowUpRight size={22} />
            </NavLink>
          ))}
        </nav>

        {/* MOBILE FOOTER */}
        <div className="lux-drawer__foot">
          <Link
            to="/book-service"
            className="lux-m-cta"
            onClick={closeAll}
          >
            <span>
              <small>Need a purification solution?</small>
              Book Sales & Service
            </span>

            <ArrowRight size={24} />
          </Link>

          <p className="lux-drawer__tag">
            Pure Water. Healthier Tomorrow.
          </p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
