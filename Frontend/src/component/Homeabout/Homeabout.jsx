import React from "react";
import { Link } from "react-router-dom";
import "./Homeabout.css";

/* =====================================================
   DATA
===================================================== */

const makeArea = (number, name, city, zone, pincodes, coverage) => ({
  number,
  name,
  city,
  zone,
  pincodes,
  coverage: coverage || "Local service support",
  water: "On-site TDS test",
  response: "Booking confirmed",
});

const serviceAreas = [
  makeArea("01", "Patia", "Bhubaneswar", "NORTH", "751024 · 751031"),
  makeArea("02", "Saheed Nagar", "Bhubaneswar", "EAST", "751007 · 751022"),
  makeArea("03", "Khandagiri", "Bhubaneswar", "SOUTH", "751030 · 751019"),
  makeArea("04", "CDA", "Cuttack", "CENTRAL", "753014 · 753015"),
  makeArea("05", "Puri Town", "Puri", "COASTAL", "752001 · 752002", "Service by appointment"),
  makeArea("06", "Dhenkanal Town", "Dhenkanal", "WEST", "759001"),
];

const highlights = [
  { icon: "water", title: "Water Quality", text: "TDS testing at your location" },
  { icon: "clock", title: "Service Scheduling", text: "Confirmed when you book" },
  { icon: "team", title: "Customer Support", text: "For homes and businesses" },
];

/* =====================================================
   ICONS
===================================================== */

const iconPaths = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  water: (
    <>
      <path d="M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5Z" />
      <path d="M9 15.5c.2 1.5 1.2 2.4 2.7 2.8" />
    </>
  ),
  team: (
    <>
      <path d="M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 20v-1.5a4 4 0 0 0-3-3.87M16 3.2a4 4 0 0 1 0 7.6" />
    </>
  ),
};

const AreaIcon = ({ type }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {iconPaths[type]}
  </svg>
);

/* =====================================================
   COMPONENT
===================================================== */

const Homeabout = () => {
  // Scrolls to the About section if it is on this page
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="Homeabout" id="home-service-areas">
      <div className="Homeabout__container">
        {/* HEADING */}
        <div className="Homeabout__heading">
          <div className="Homeabout__heading-content">
            <span className="Homeabout__eyebrow">
              <span className="Homeabout__eyebrow-line" />
              WHERE WE WORK
            </span>

            <h2>
              Serving Odisha with <br />
              <span>care, quality and commitment.</span>
            </h2>

            <p>
              Bringing water purification products, essential RO components
              and electronics closer to homes and businesses across Odisha.
              Explore some of our service locations below.
            </p>
          </div>

          <Link to="/services" className="Homeabout__all-link">
            Explore All Services
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* SUMMARY */}
        <div className="Homeabout__summary">
          {highlights.map((item) => (
            <div className="Homeabout__summary-item" key={item.title}>
              <span className="Homeabout__summary-icon">
                <AreaIcon type={item.icon} />
              </span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* AREA CARDS */}
        <div className="Homeabout__grid">
          {serviceAreas.map((area, index) => (
            <article
              className="Homeabout__card"
              key={area.number}
              style={{ "--card-index": index }}
            >
              <div className="Homeabout__card-top">
                <div>
                  <span className="Homeabout__card-number">{area.number}</span>
                  <h3>{area.name}</h3>
                  <span className="Homeabout__city">{area.city}</span>
                </div>
                <span className="Homeabout__zone">{area.zone}</span>
              </div>

              <div className="Homeabout__pincodes">
                <span className="Homeabout__pin-dot" />
                {area.pincodes}
              </div>

              <div className="Homeabout__details">
                {[
                  ["water", "Water profile", area.water],
                  ["clock", "Response", area.response],
                  ["team", "Coverage", area.coverage],
                ].map(([icon, label, value]) => (
                  <div className="Homeabout__detail-row" key={label}>
                    <span className="Homeabout__detail-label">
                      <AreaIcon type={icon} />
                      {label}
                    </span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>

              <Link
                to="/services"
                className="Homeabout__card-link"
                aria-label={`${area.name} service details, ${area.city}`}
              >
                {area.name} service details
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>

        {/* NOTE */}
        <div className="Homeabout__note">
          <span className="Homeabout__note-icon" aria-hidden="true">✦</span>
          <p>
            Water quality can vary from one building and water source to
            another, even within the same locality. We recommend checking the
            inlet water TDS at your tap before selecting a suitable
            purification system. Service availability and visit timing are
            confirmed during booking.
          </p>
        </div>

        {/* ABOUT CTA */}
        <div className="Homeabout__bottom">
          <div>
            <span className="Homeabout__bottom-eyebrow">GET TO KNOW US</span>
            <h3>
              More than products.
              <span> A commitment to better living.</span>
            </h3>
            <p>
              Discover our approach, our values and our commitment to
              dependable water purification and electronics solutions.
            </p>
          </div>

          <Link
            to="/#about"
            className="Homeabout__about-button"
            onClick={scrollToAbout}
          >
            Discover About Us
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Homeabout;