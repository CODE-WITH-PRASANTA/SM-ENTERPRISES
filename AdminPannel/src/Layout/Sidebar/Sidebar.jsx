
import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  X,
  Sparkles,
  ChevronDown,
  MapPinned,
  ContactRound,
  Users,
} from "lucide-react";

import { menuSections } from "../adminMenu/adminMenu";
import logo from "../../assets/SM_ENTERPRISE_LOGO.png";
import "./Sidebar.css";

const PRODUCT_ITEMS = [
  { title: "Add Product", path: "/admin/add-product" },
  { title: "Manage Products", path: "/admin/manage-products" },
];

const SERVICE_AREA_ITEMS = [
  {
    title: "Add Service Area",
    path: "/admin/service-area/add",
  },
  {
    title: "Manage Service Areas",
    path: "/admin/service-area/manage",
  },
];

const CONTACT_INFORMATION_ITEMS = [
  {
    title: "Contact Information",
    path: "/admin/contact-information",
  },
];

const USER_ITEMS = [
  {
    title: "User",
    path: "/admin/users",
  },
];

const Sidebar = ({
  isCollapsed = false,
  isMobileOpen = false,
  onCloseMobile = () => {},
}) => {
  const { pathname } = useLocation();

  const onProductPage = PRODUCT_ITEMS.some(
    (item) => item.path === pathname
  );

  const onServiceAreaPage = SERVICE_AREA_ITEMS.some(
    (item) => item.path === pathname
  );

  const onContactInformationPage =
    CONTACT_INFORMATION_ITEMS.some(
      (item) => item.path === pathname
    );

  const onUserPage = USER_ITEMS.some(
    (item) => item.path === pathname
  );

  const [tip, setTip] = useState(null);

  const [productsOpen, setProductsOpen] =
    useState(onProductPage);

  const [serviceAreaOpen, setServiceAreaOpen] =
    useState(onServiceAreaPage);

  useEffect(() => {
    setTip(null);
  }, [isCollapsed]);

  useEffect(() => {
    if (onProductPage) {
      setProductsOpen(true);
    }
  }, [onProductPage]);

  useEffect(() => {
    if (onServiceAreaPage) {
      setServiceAreaOpen(true);
    }
  }, [onServiceAreaPage]);

  const showTip = (event, label) => {
    if (!isCollapsed) return;

    const box = event.currentTarget.getBoundingClientRect();

    setTip({
      label,
      top: box.top + box.height / 2,
    });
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

  const renderItem = (item) => {
    const Icon = item.icon;
    const index = order++;
    const isProducts = item.title === "Products";

    const content = (
      <>
        <span className="sxa-link-icon">
          <Icon size={19} />
        </span>

        <span className="sxa-link-text">
          {item.title}
        </span>
      </>
    );

    if (!isProducts || isCollapsed) {
      return (
        <NavLink
          key={item.path}
          to={
            isProducts
              ? "/admin/manage-products"
              : item.path
          }
          onClick={handleNavigate}
          className={({ isActive }) =>
            `sxa-link ${
              isActive ||
              (isProducts && onProductPage)
                ? "is-active"
                : ""
            }`
          }
          style={{ "--i": index }}
          {...tipProps(item.title)}
        >
          {content}
        </NavLink>
      );
    }

    return (
      <React.Fragment key={item.path}>
        <button
          type="button"
          className={`sxa-link sxa-dropdown-toggle ${
            productsOpen ? "is-open" : ""
          } ${onProductPage ? "is-active" : ""}`}
          style={{ "--i": index }}
          onClick={() =>
            setProductsOpen((prev) => !prev)
          }
          aria-expanded={productsOpen}
          aria-controls="sxa-products-menu"
        >
          {content}

          <span
            className={`sxa-dropdown-arrow ${
              productsOpen ? "is-open" : ""
            }`}
            aria-hidden="true"
          >
            <ChevronDown size={17} />
          </span>
        </button>

        <div
          id="sxa-products-menu"
          className={`sxa-dropdown-menu ${
            productsOpen ? "is-open" : ""
          }`}
        >
          {PRODUCT_ITEMS.map((sub) => (
            <NavLink
              key={sub.path}
              to={sub.path}
              onClick={handleNavigate}
              className={({ isActive }) =>
                `sxa-link sxa-sub-link ${
                  isActive ? "is-active" : ""
                }`
              }
            >
              <span className="sxa-link-text">
                {sub.title}
              </span>
            </NavLink>
          ))}
        </div>
      </React.Fragment>
    );
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      <div
        className={`sxa-sidebar-overlay ${
          isMobileOpen ? "is-open" : ""
        }`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      {/* SIDEBAR */}
      <aside
        className={`sxa-sidebar ${
          isCollapsed ? "is-collapsed" : ""
        } ${
          isMobileOpen ? "is-mobile-open" : ""
        }`}
        aria-label="Admin navigation"
      >
        {/* HEADER */}
        <div className="sxa-sidebar-header">
          <div className="sxa-brand">
            <img
              src={logo}
              alt="SM Enterprises"
              className="sxa-brand-logo"
              draggable="false"
            />

            <span
              className="sxa-brand-mark"
              aria-hidden="true"
            >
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

        {/* NAVIGATION */}
        <div
          className="sxa-sidebar-content"
          onScroll={hideTip}
        >
          <nav className="sxa-nav" aria-label="Main">

            {/* EXISTING MENU SECTIONS */}
            {menuSections.map((section) => (
              <div
                className="sxa-section"
                key={section.label}
              >
                <div className="sxa-section-label">
                  <span>{section.label}</span>
                </div>

                {section.items.map(renderItem)}
              </div>
            ))}

            {/* SERVICE AREA MANAGEMENT */}
            <div className="sxa-section sxa-service-area-section">
              <div className="sxa-section-label">
                <span>MANAGEMENT</span>
              </div>

              {isCollapsed ? (
                <NavLink
                  to="/admin/service-area/manage"
                  onClick={handleNavigate}
                  className={({ isActive }) =>
                    `sxa-link ${
                      isActive || onServiceAreaPage
                        ? "is-active"
                        : ""
                    }`
                  }
                  style={{ "--i": order++ }}
                  {...tipProps("Service Area Manage")}
                >
                  <span className="sxa-link-icon">
                    <MapPinned size={19} />
                  </span>

                  <span className="sxa-link-text">
                    Service Area Manage
                  </span>
                </NavLink>
              ) : (
                <>
                  <button
                    type="button"
                    className={`sxa-link sxa-dropdown-toggle ${
                      serviceAreaOpen ? "is-open" : ""
                    } ${
                      onServiceAreaPage ? "is-active" : ""
                    }`}
                    style={{ "--i": order++ }}
                    onClick={() =>
                      setServiceAreaOpen((prev) => !prev)
                    }
                    aria-expanded={serviceAreaOpen}
                    aria-controls="sxa-service-area-menu"
                  >
                    <span className="sxa-link-icon">
                      <MapPinned size={19} />
                    </span>

                    <span className="sxa-link-text">
                      Service Area Manage
                    </span>

                    <span
                      className={`sxa-dropdown-arrow ${
                        serviceAreaOpen ? "is-open" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown size={17} />
                    </span>
                  </button>

                  <div
                    id="sxa-service-area-menu"
                    className={`sxa-dropdown-menu ${
                      serviceAreaOpen ? "is-open" : ""
                    }`}
                  >
                    {SERVICE_AREA_ITEMS.map((sub) => (
                      <NavLink
                        key={sub.path}
                        to={sub.path}
                        onClick={handleNavigate}
                        className={({ isActive }) =>
                          `sxa-link sxa-sub-link ${
                            isActive ? "is-active" : ""
                          }`
                        }
                      >
                        <span className="sxa-link-text">
                          {sub.title}
                        </span>
                      </NavLink>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* CONTACT INFORMATION SECTION */}
            <div className="sxa-section">
              <div className="sxa-section-label">
                <span>CONTACT INFORMATION</span>
              </div>

              {CONTACT_INFORMATION_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={handleNavigate}
                  className={({ isActive }) =>
                    `sxa-link ${
                      isActive || onContactInformationPage
                        ? "is-active"
                        : ""
                    }`
                  }
                  style={{ "--i": order++ }}
                  {...tipProps(item.title)}
                >
                  <span className="sxa-link-icon">
                    <ContactRound size={19} />
                  </span>

                  <span className="sxa-link-text">
                    {item.title}
                  </span>
                </NavLink>
              ))}
            </div>

            {/* USER SECTION */}
            <div className="sxa-section">
              <div className="sxa-section-label">
                <span>USER</span>
              </div>

              {USER_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={handleNavigate}
                  className={({ isActive }) =>
                    `sxa-link ${
                      isActive || onUserPage
                        ? "is-active"
                        : ""
                    }`
                  }
                  style={{ "--i": order++ }}
                  {...tipProps(item.title)}
                >
                  <span className="sxa-link-icon">
                    <Users size={19} />
                  </span>

                  <span className="sxa-link-text">
                    {item.title}
                  </span>
                </NavLink>
              ))}
            </div>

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
        <div
          className="sxa-tip"
          style={{ top: tip.top }}
          role="tooltip"
        >
          {tip.label}
        </div>
      )}
    </>
  );
};

export default Sidebar;
