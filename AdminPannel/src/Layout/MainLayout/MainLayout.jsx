import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../Sidebar/Sidebar";
import Topbar from "../Topbar/Topbar";
import { findRoute, prettify } from "../adminMenu/adminMenu";

import "../Sidebar/Sidebar.css";
import "../Topbar/Topbar.css";
import "../../Components/Theme/Theme.css";
import "./MainLayout.css";

const MOBILE_QUERY = "(max-width: 900px)";
const STORAGE_KEY = "sxa-sidebar-collapsed";

const readCollapsed = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

const MainLayout = () => {
  const location = useLocation();

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(MOBILE_QUERY).matches
      : false
  );
  const [isCollapsed, setIsCollapsed] = useState(readCollapsed);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const route = findRoute(location.pathname);
  const pageTitle = route?.title || prettify(location.pathname);
  const collapsed = !isMobile && isCollapsed;

  // responsive detection
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (event) => {
      setIsMobile(event.matches);
      if (!event.matches) setIsMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // remember collapse state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, isCollapsed ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [isCollapsed]);

  // close drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  // body lock + Escape for the mobile drawer
  useEffect(() => {
    if (!isMobileOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event) => {
      if (event.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMobileOpen]);

  const toggleSidebar = () => {
    if (isMobile) setIsMobileOpen((p) => !p);
    else setIsCollapsed((p) => !p);
  };

  return (
    <div
      className={`sxa-shell ${collapsed ? "is-collapsed" : ""} ${
        isMobileOpen ? "is-mobile-open" : ""
      }`}
    >
      <Sidebar
        isCollapsed={collapsed}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        onExpand={() => setIsCollapsed(false)}
      />

      <div className="sxa-main">
        <Topbar
          toggleSidebar={toggleSidebar}
          isCollapsed={collapsed}
          isMobileOpen={isMobileOpen}
        />

        <main className="sxa-content">
          <div
            className="sxa-page"
            key={location.pathname}
            data-page-title={pageTitle}
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;