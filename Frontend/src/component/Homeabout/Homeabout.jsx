
import React from "react";
import { Link } from "react-router-dom";
import "./Homeabout.css";

/* =====================================================
   HOME ABOUT — ODISHA SERVICE AREAS
   Water Purifier & Electronics Services
===================================================== */

const serviceAreas = [
  {
    name: "Patia",
    city: "Bhubaneswar",
    zone: "NORTH",
    pincodes: "751024 · 751031",
    water: "On-site TDS test",
    response: "Booking confirmed",
    coverage: "Local service support",
    number: "01",
  },
  {
    name: "Saheed Nagar",
    city: "Bhubaneswar",
    zone: "EAST",
    pincodes: "751007 · 751022",
    water: "On-site TDS test",
    response: "Booking confirmed",
    coverage: "Local service support",
    number: "02",
  },
  {
    name: "Khandagiri",
    city: "Bhubaneswar",
    zone: "SOUTH",
    pincodes: "751030 · 751019",
    water: "On-site TDS test",
    response: "Booking confirmed",
    coverage: "Local service support",
    number: "03",
  },
  {
    name: "CDA",
    city: "Cuttack",
    zone: "CENTRAL",
    pincodes: "753014 · 753015",
    water: "On-site TDS test",
    response: "Booking confirmed",
    coverage: "Local service support",
    number: "04",
  },
  {
    name: "Puri Town",
    city: "Puri",
    zone: "COASTAL",
    pincodes: "752001 · 752002",
    water: "On-site TDS test",
    response: "Booking confirmed",
    coverage: "Service by appointment",
    number: "05",
  },
  {
    name: "Dhenkanal Town",
    city: "Dhenkanal",
    zone: "WEST",
    pincodes: "759001",
    water: "On-site TDS test",
    response: "Booking confirmed",
    coverage: "Local service support",
    number: "06",
  },
];

/* =====================================================
   INLINE ICONS
===================================================== */

const AreaIcon = ({ type }) => {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (type === "clock") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }

  if (type === "water") {
    return (
      <svg {...common}>
        <path d="M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5Z" />
        <path d="M9 15.5c.2 1.5 1.2 2.4 2.7 2.8" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 20v-1.5a4 4 0 0 0-3-3.87M16 3.2a4 4 0 0 1 0 7.6" />
    </svg>
  );
};

/* =====================================================
   MAIN component
===================================================== */

const Homeabout = () => {
  return (
    <section className="Homeabout" id="home-service-areas">
      <div className="Homeabout__container">

        {/* SECTION HEADING */}

        <div className="Homeabout__heading">
          <div className="Homeabout__heading-content">
            <span className="Homeabout__eyebrow">
              <span className="Homeabout__eyebrow-line" />
              WHERE WE WORK
            </span>

            <h2>
              Serving Odisha with
              <br />
              <span>care, quality and commitment.</span>
            </h2>

            <p>
              Bringing water purification products, essential RO
              components and electronics closer to homes and businesses
              across Odisha. Explore some of our service locations below.
            </p>
          </div>

          <Link to="/services" className="Homeabout__all-link">
            <span>Explore All Services</span>
            <span className="Homeabout__link-arrow">↗</span>
          </Link>
        </div>

        {/* LOCATION SUMMARY */}

        <div className="Homeabout__summary">
          <div className="Homeabout__summary-item">
            <span className="Homeabout__summary-icon">
              <AreaIcon type="water" />
            </span>
            <div>
              <strong>Water Quality</strong>
              <span>TDS testing at your location</span>
            </div>
          </div>

          <span className="Homeabout__summary-divider" />

          <div className="Homeabout__summary-item">
            <span className="Homeabout__summary-icon">
              <AreaIcon type="clock" />
            </span>
            <div>
              <strong>Service Scheduling</strong>
              <span>Confirmed when you book</span>
            </div>
          </div>

          <span className="Homeabout__summary-divider" />

          <div className="Homeabout__summary-item">
            <span className="Homeabout__summary-icon">
              <AreaIcon type="team" />
            </span>
            <div>
              <strong>Customer Support</strong>
              <span>For homes and businesses</span>
            </div>
          </div>
        </div>

        {/* SERVICE AREA CARDS */}

        <div className="Homeabout__grid">
          {serviceAreas.map((area, index) => (
            <article
              className="Homeabout__card"
              key={area.number}
              style={{ "--card-index": index }}
            >
              <div className="Homeabout__card-top">
                <div className="Homeabout__location-title">
                  <span className="Homeabout__card-number">
                    {area.number}
                  </span>

                  <h3>{area.name}</h3>
                  <span className="Homeabout__city">{area.city}</span>
                </div>

                <span className="Homeabout__zone">{area.zone}</span>
              </div>

              <div className="Homeabout__pincodes">
                <span className="Homeabout__pin-dot" />
                {area.pincodes}
              </div>

              <div className="Homeabout__card-divider" />

              <div className="Homeabout__details">
                <div className="Homeabout__detail-row">
                  <span className="Homeabout__detail-label">
                    <AreaIcon type="water" />
                    Water profile
                  </span>
                  <strong>{area.water}</strong>
                </div>

                <div className="Homeabout__detail-row">
                  <span className="Homeabout__detail-label">
                    <AreaIcon type="clock" />
                    Response
                  </span>
                  <strong>{area.response}</strong>
                </div>

                <div className="Homeabout__detail-row">
                  <span className="Homeabout__detail-label">
                    <AreaIcon type="team" />
                    Coverage
                  </span>
                  <strong>{area.coverage}</strong>
                </div>
              </div>

              <Link
                to="/services"
                className="Homeabout__card-link"
                aria-label={`Explore services in ${area.name}, ${area.city}`}
              >
                <span>{area.name} service details</span>
                <span className="Homeabout__card-link-arrow">→</span>
              </Link>
            </article>
          ))}
        </div>

        {/* WATER QUALITY NOTE */}

        <div className="Homeabout__note">
          <span className="Homeabout__note-icon">✦</span>
          <p>
            Water quality can vary from one building and water source
            to another, even within the same locality. We recommend
            checking the inlet water TDS at your tap before selecting
            a suitable purification system. Service availability and
            visit timing are confirmed during booking.
          </p>
        </div>

        {/* ABOUT CTA */}

        <div className="Homeabout__bottom">
          <div className="Homeabout__bottom-content">
            <span className="Homeabout__bottom-eyebrow">
              GET TO KNOW US
            </span>

            <h3>
              More than products.
              <span> A commitment to better living.</span>
            </h3>

            <p>
              Discover our approach, our values and our commitment
              to dependable water purification and electronics solutions.
            </p>
          </div>

          <Link to="/#about" className="Homeabout__about-button">
            <span>Discover About Us</span>
            <span className="Homeabout__about-arrow">↗</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Homeabout;
