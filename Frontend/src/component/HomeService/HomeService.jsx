import React from "react";
import { Link } from "react-router-dom";
import "./HomeService.css";

/* =====================================================
   BRAND LOGOS
===================================================== */

const brands = [
  { name: "KLEVER", domain: "kleverappliances.com" },
  { name: "FONIX", domain: "fonixindia.com" },
  { name: "G SERIES", domain: "elixer.in" },
  { name: "USHA", domain: "usha.com" },
  { name: "CHEN", domain: "" },
  { name: "Z-PEX", domain: "zpexro.com" },
];

/* =====================================================
   SERVICE DATA
===================================================== */

const services = [
  {
    number: "01",
    icon: "droplet",
    title: "Water Purifiers",
    description:
      "Modern RO, UV and water purification solutions for cleaner everyday drinking water.",
    tags: ["RO Systems", "UV Purifiers", "Water Filters"],
  },
  {
    number: "02",
    icon: "settings",
    title: "RO Parts & Accessories",
    description:
      "Essential purifier components, replacement filters and accessories for reliable performance.",
    tags: ["RO Membranes", "Filters", "Spare Parts"],
  },
  {
    number: "03",
    icon: "zap",
    title: "Electronics",
    description:
      "Useful electronic products and accessories designed for everyday convenience.",
    tags: ["Home Electronics", "Accessories", "Essentials"],
  },
  {
    number: "04",
    icon: "house",
    title: "Home Appliances",
    description:
      "Practical home appliance solutions that make everyday living easier and smarter.",
    tags: ["Home Products", "Appliances", "Daily Needs"],
  },
];

/* =====================================================
   SERVICE ICONS
===================================================== */

const ServiceIcon = ({ type }) => {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = {
    droplet: (
      <>
        <path d="M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5Z" />
        <path d="M9 15.5c.2 1.5 1.2 2.4 2.7 2.8" />
      </>
    ),

    settings: (
      <>
        <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
        <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" />
      </>
    ),

    zap: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,

    house: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9" />
        <path d="M9 21v-7h6v7" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      {paths[type]}
    </svg>
  );
};

/* =====================================================
   HOMESERVICE COMPONENT
===================================================== */

const HomeService = () => {
  return (
    <section className="HomeService">
      <div className="HomeService__container">

        {/* SECTION HEADING */}

        <div className="HomeService__heading">
          <div className="HomeService__heading-left">
            <span className="HomeService__eyebrow">
              <span className="HomeService__eyebrow-line" />
              WHAT WE OFFER
            </span>

            <h2>
              Solutions for
              <br />
              <span>better everyday living.</span>
            </h2>

            <p>
              From pure drinking water to essential electronics, explore
              products and solutions that bring convenience, comfort and
              reliability to your home.
            </p>
          </div>

          <Link to="/services" className="HomeService__top-link">
            <span>Explore All Services</span>
            <span className="HomeService__top-arrow">↗</span>
          </Link>
        </div>

        {/* MAIN CONTENT */}

        <div className="HomeService__main">

          {/* ANIMATED BRAND ORBIT */}

          <div className="HomeService__visual">
            <div className="HomeService__visual-glow" />

            <div className="HomeService__orbit">

              <div className="HomeService__orbit-ring HomeService__orbit-ring--outer" />

              <div className="HomeService__orbit-ring HomeService__orbit-ring--inner" />

              {/* ROTATING BRAND LOGOS */}

              <div className="HomeService__orbit-track">
                {brands.map((brand, index) => (
                  <div
                    className="HomeService__brand-position"
                    key={brand.name}
                    style={{
                      "--brand-angle": `${index * (360 / brands.length)}deg`,
                    }}
                  >
                    <div className="HomeService__brand-chip">

                      {brand.domain && (
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${brand.domain}&sz=128`}
                          alt={`${brand.name} logo`}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      )}

                      <span>{brand.name}</span>

                    </div>
                  </div>
                ))}
              </div>

              {/* CENTER CONTENT */}

              <div className="HomeService__center">
                <div className="HomeService__center-icon">
                  <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M24 4S10 19 10 29a14 14 0 0 0 28 0C38 19 24 4 24 4Z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />

                    <path
                      d="M19 29c.4 3.1 2.3 5 5.3 5.6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <span>QUALITY</span>

                <strong>Everyday</strong>
                <strong>Essentials</strong>

                <div className="HomeService__center-line" />

                <small>WATER · ELECTRONICS</small>
              </div>

              {/* ORBIT DECORATIONS */}

              <span className="HomeService__orbit-dot HomeService__orbit-dot--one" />

              <span className="HomeService__orbit-dot HomeService__orbit-dot--two" />

              <span className="HomeService__orbit-dot HomeService__orbit-dot--three" />

            </div>

            <div className="HomeService__visual-caption">
              <span className="HomeService__caption-star">✦</span>
              Multiple brands. Everyday solutions.
            </div>
          </div>

          {/* SERVICE CARDS */}

          <div className="HomeService__services">
            {services.map((service) => (
              <Link
                to="/services"
                className="HomeService__service"
                key={service.number}
              >
                <div className="HomeService__service-top">
                  <span className="HomeService__service-number">
                    {service.number}
                  </span>

                  <span className="HomeService__service-icon">
                    <ServiceIcon type={service.icon} />
                  </span>

                  <span className="HomeService__service-arrow">
                    ↗
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="HomeService__tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

        </div>

        {/* BOTTOM CTA */}

        <div className="HomeService__bottom">
          <div className="HomeService__bottom-left">
            <span className="HomeService__bottom-symbol">✦</span>

            <div>
              <strong>Looking for the right solution?</strong>

              <p>
                Explore our products and services for your everyday needs.
              </p>
            </div>
          </div>

          <Link to="/contact" className="HomeService__button">
            <span>Get in Touch</span>
            <span className="HomeService__button-arrow">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HomeService;