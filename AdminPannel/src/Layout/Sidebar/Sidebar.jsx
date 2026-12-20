import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { X, Sparkles } from "lucide-react";

import { menuSections } from "../adminMenu/adminMenu";
import logo from '../../assets/SM_ENTERPRISE_LOGO.png'; // <-- your logo file
import "./Sidebar.css";

const Sidebar = ({
  isCollapsed = false,
  isMobileOpen = false,
  onCloseMobile = () => {},
}) => {
  const [tip, setTip] = useState(null);

  // clear tooltip when the rail expands/collapses
  useEffect(() => {
    setTip(null);
  }, [isCollapsed]);

  const showTip = (event, label) => {
    if (!isCollapsed) return;
    const box = event.currentTarget.getBoundingClientRect();
    setTip({ label, top: box.top + box.height / 2 });
  };

  const hideTip = () => setTip(null);

  const handleNavigate = () => {
    hideTip();
    onCloseMobile();
  };

  const tipProps = (label) => ({
    onMouseEnter: (event) => showTip(event, label),
    onMouseLeave: hideTip,
    onFocus: (event) => showTip(event, label),
    onBlur: hideTip,
  });

  let order = 0;

  return (
    <>
      {/* MOBILE OVERLAY */}
      <div
        className={`sxa-sidebar-overlay ${isMobileOpen ? "is-open" : ""}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      {/* SIDEBAR */}
      <aside
        className={`sxa-sidebar ${isCollapsed ? "is-collapsed" : ""} ${
          isMobileOpen ? "is-mobile-open" : ""
        }`}
        aria-label="Admin navigation"
      >
        {/* HEADER / LOGO */}
        <div className="sxa-sidebar-header">
          <div className="sxa-brand">
            <img
              src={logo}
              alt="SM Enterprises"
              className="sxa-brand-logo"
              draggable="false"
            />
            <span className="sxa-brand-mark" aria-hidden="true">
              SM
            </span>
          </div>

          <button
            type="button"
            className="sxa-mobile-close"
            onClick={onCloseMobile}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        {/* MENU */}
        <div className="sxa-sidebar-content" onScroll={hideTip}>
          <nav className="sxa-nav" aria-label="Main">
            {menuSections.map((section) => (
              <div className="sxa-section" key={section.label}>
                <div className="sxa-section-label">
                  <span>{section.label}</span>
                </div>

                {section.items.map((item) => {
                  const Icon = item.icon;
                  const index = order++;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={handleNavigate}
                      className={({ isActive }) =>
                        `sxa-link ${isActive ? "is-active" : ""}`
                      }
                      style={{ "--i": index }}
                      {...tipProps(item.title)}
                    >
                      <span className="sxa-link-icon">
                        <Icon size={19} />
                      </span>
                      <span className="sxa-link-text">{item.title}</span>
                    </NavLink>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* FOOTER */}
        <div className="sxa-sidebar-footer">
          <div className="sxa-footer-card">
            <span className="sxa-footer-icon">
              <Sparkles size={18} />
            </span>
            <span className="sxa-footer-text">
              <strong>SM Enterprises</strong>
              <small>Admin console</small>
            </span>
          </div>
        </div>
      </aside>

      {/* COLLAPSED TOOLTIP */}
      {isCollapsed && tip && (
        <div className="sxa-tip" style={{ top: tip.top }} role="tooltip">
          {tip.label}
        </div>
      )}
    </>
  );
};

export default Sidebar;