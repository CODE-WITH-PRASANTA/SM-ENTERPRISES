import React from "react";
import {
  Phone,
  MessageCircle,
} from "lucide-react";

import "./AboutTwo.css";

// ==========================================
// COMPANY CONTACT DETAILS
// ==========================================

const PHONE_NUMBER = "9668738265";

const WHATSAPP_NUMBER = "919668738265";

// ==========================================
// ABOUT CONTACT BANNER
// ==========================================

const AboutTwo = () => {
  const whatsappMessage = encodeURIComponent(
    "Hello SM ENTERPRISE, I would like to book a water purifier service and water quality test."
  );

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <section className="sm-about-two-section">
      <div className="sm-about-two-container">
        <div className="sm-about-two-banner">

          {/* BACKGROUND DECORATION */}

          <div
            className="sm-about-two-pattern"
            aria-hidden="true"
          />

          {/* LEFT CONTENT */}

          <div className="sm-about-two-content">
            <span className="sm-about-two-label">
              GET IN TOUCH
            </span>

            <h2>
              Start with a free water test,
              not a sales pitch
            </h2>

            <p>
              Our SM ENTERPRISE team helps you understand
              your water quality and choose the right
              purification solution. Get honest
              recommendations without unnecessary
              sales pressure.
            </p>
          </div>

          {/* CONTACT BUTTONS */}

          <div className="sm-about-two-actions">

            <a
              href={`tel:+91${PHONE_NUMBER}`}
              className="sm-about-two-call"
              aria-label="Call SM ENTERPRISE"
            >
              <Phone size={21} strokeWidth={2} />

              <span>Call Now</span>
            </a>

            <a
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              className="sm-about-two-whatsapp"
              aria-label="Contact SM ENTERPRISE on WhatsApp"
            >
              <MessageCircle
                size={22}
                strokeWidth={2}
              />

              <span>WhatsApp Us</span>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTwo;