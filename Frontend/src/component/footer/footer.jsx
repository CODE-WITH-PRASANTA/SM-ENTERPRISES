
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowUp,
  ChevronRight,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import LOGO from "../../assets/SM_ENTERPRISE_LOGO.png";
import "./footer.css";

const productLinks = [
  { title: "Water Purifier", path: "/products" },
  { title: "Water Cooler", path: "/products" },
  { title: "Commercial RO", path: "/products" },
  { title: "Chimney", path: "/products" },
];

const quickLinks = [
  { title: "Home", path: "/" },
  { title: "About Us", path: "/about" },
  { title: "Our Services", path: "/services" },
  { title: "Service Areas", path: "/service-areas" },
  { title: "Water Report", path: "/water-report" },
  { title: "Contact Us", path: "/contact" },
];

const scrollTop = () =>
  window.scrollTo({ top: 0, behavior: "smooth" });

const Footer = () => {
  return (
    <footer className="luxf">
      {/* CTA */}
      <div className="luxf-cta-wrap"></div>

      {/* MAIN */}
      <div className="luxf-main">
        <div className="luxf-grid">

          {/* Brand */}
          <div className="luxf-brand">
            <Link
              to="/"
              onClick={scrollTop}
              aria-label="SM Enterprises home"
            >
              <img src='https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/SM_ENTERPRISE_LOGO.png' alt="Logo" />
            </Link>

            <p>
              Your trusted destination for water purification solutions. We
              help homes and businesses get cleaner, safer and better-tasting
              water.
            </p>

            <div className="luxf-tag">
              <i></i> Pure Water. Better Life.
            </div>
          </div>

          {/* Quick Links */}
          <div className="luxf-col">
            <h3>Quick Links</h3>
            <span className="luxf-line"></span>

            <ul>
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} onClick={scrollTop}>
                    <ChevronRight size={16} strokeWidth={2.4} />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="luxf-col">
            <h3>Our Products</h3>
            <span className="luxf-line"></span>

            <ul>
              {productLinks.map((item) => (
                <li key={item.title}>
                  <Link to={item.path} onClick={scrollTop}>
                    <ChevronRight size={16} strokeWidth={2.4} />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/products"
              className="luxf-enquiry"
              onClick={scrollTop}
            >
              Explore All Products
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Contact */}
          <div className="luxf-col">
            <h3>Get In Touch</h3>
            <span className="luxf-line"></span>

            <div className="luxf-contact">
              <span className="luxf-contact__icon">
                <MapPin size={20} strokeWidth={1.8} />
              </span>

              <div>
                <strong>Our Location</strong>
                <p>
                  Contact us for our business location and service availability.
                </p>
              </div>
            </div>

            <div className="luxf-contact">
              <span className="luxf-contact__icon">
                <Mail size={20} strokeWidth={1.8} />
              </span>

              <div>
                <strong>Email Us</strong>
                <Link to="/contact">Send us an enquiry</Link>
              </div>
            </div>

            <div className="luxf-contact">
              <span className="luxf-contact__icon">
                <Phone size={20} strokeWidth={1.8} />
              </span>

              <div>
                <strong>Sales &amp; Service</strong>
                <Link to="/book-service">Request a callback</Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="luxf-bottom">
        <div className="luxf-bottom__inner">
          <p>
            © {new Date().getFullYear()}{" "}
            <strong>SM Enterprises.</strong> All rights reserved.
          </p>

          <p className="luxf-bottom__mid">
            Designed for a cleaner, healthier tomorrow.
          </p>

          <button
            type="button"
            className="luxf-top"
            onClick={scrollTop}
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp size={18} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
