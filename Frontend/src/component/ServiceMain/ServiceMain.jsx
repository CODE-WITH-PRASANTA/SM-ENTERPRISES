
import React, { useState } from "react";
import {
  Wrench,
  House,
  ShoppingBag,
  Droplets,
  Wind,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  MapPin,
  ChevronDown,
} from "lucide-react";
import "./ServiceMain.css";

const WHATSAPP_NUMBER = "919668738265";

const services = [
  {
    id: 1,
    icon: Wrench,
    tag: "SERVICE & REPAIR",
    title: "Water Purifier Repair",
    description:
      "Professional inspection and repair for water purifiers with low flow, leakage, unusual taste, or performance issues.",
    details: [
      "Water flow and leakage inspection",
      "Filter and membrane condition check",
      "Fault diagnosis and repair estimate",
      "Service completion after customer approval",
    ],
  },
  {
    id: 2,
    icon: House,
    tag: "HOME VISIT",
    title: "Water Purifier Installation",
    description:
      "Get your new domestic water purifier installed with proper placement, connection, and a basic operating demonstration.",
    details: [
      "Installation location assessment",
      "Water inlet and outlet connection",
      "Leakage and working condition check",
      "Basic usage guidance",
    ],
  },
  {
    id: 3,
    icon: Droplets,
    tag: "WATER SOLUTIONS",
    title: "RO & UV Water Purifier",
    description:
      "Find a suitable RO, UV, or multi-stage purifier for your home's water source and daily water requirements.",
    details: [
      "Water source and requirement discussion",
      "Suitable purifier model guidance",
      "Filter and membrane information",
      "Installation support",
    ],
  },
  {
    id: 4,
    icon: ShieldCheck,
    tag: "MAINTENANCE",
    title: "Annual Maintenance Service",
    description:
      "Regular purifier maintenance to help keep your system clean, efficient, and working as expected.",
    details: [
      "Scheduled maintenance visits",
      "Filter condition assessment",
      "System performance checks",
      "Replacement recommendations when required",
    ],
  },
  {
    id: 5,
    icon: ShoppingBag,
    tag: "PRODUCT SALES",
    title: "Water Purifier Sales",
    description:
      "Explore domestic and commercial water purification options for homes, offices, shops, and institutions across Odisha.",
    details: [
      "Domestic and commercial options",
      "Model and capacity guidance",
      "Product and installation information",
      "Enquiry support before purchase",
    ],
  },
  {
    id: 6,
    icon: Wind,
    tag: "HOME APPLIANCES",
    title: "Vacuum Cleaner Sales",
    description:
      "Explore vacuum cleaner options for everyday home and office cleaning, with product guidance before you buy.",
    details: [
      "Product and model information",
      "Home and office use guidance",
      "Feature and specification details",
      "Purchase enquiry support",
    ],
  },
  {
    id: 7,
    icon: Wrench,
    tag: "ADDITIONAL SOLUTIONS",
    title: "Water Softener Solutions",
    description:
      "Get guidance on water softening solutions for hard-water concerns in homes and selected commercial spaces.",
    details: [
      "Hard-water requirement discussion",
      "Suitable system recommendations",
      "Installation requirement guidance",
      "Maintenance information",
    ],
  },
];

function ServiceMain() {
  const [expandedService, setExpandedService] = useState(null);

  const toggleService = (id) => {
    setExpandedService((current) => (current === id ? null : id));
  };

  const openWhatsApp = () => {
    const message =
      "Hello SM ENTERPRISE, I would like to enquire about your water purifier services. Please share more details.";

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="service-main" id="services">

      {/* HERO SECTION */}
      <section className="service-main__hero">
        <div className="service-main__container">

          <div className="service-main__breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Services</span>
          </div>

          <div className="service-main__hero-content">

            <span className="service-main__eyebrow">
              <span className="service-main__eyebrow-line" />
              SERVICE & MAINTENANCE
            </span>

            <h1>
              Reliable Water Purifier
              <br className="service-main__desktop-break" />
              Services Across <span>Odisha.</span>
            </h1>

            <p>
              From installation and repair to regular maintenance and product
              guidance, get practical water purification support for your home
              or business.
            </p>

            <div className="service-main__hero-actions">

              <a
                className="service-main__primary-btn"
                href="#service-list"
              >
                Explore Our Services
                <ArrowUpRight size={16} />
              </a>

              <button
                type="button"
                className="service-main__enquiry-btn"
                onClick={openWhatsApp}
              >
                Request an Enquiry
                <ArrowUpRight size={16} />
              </button>

            </div>

            <div className="service-main__hero-meta">
              <span>
                <MapPin size={14} />
                Serving customers across Odisha
              </span>

              <span>
                <CheckCircle2 size={14} />
                Service guidance you can trust
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        className="service-main__services"
        id="service-list"
      >
        <div className="service-main__container">

          <div className="service-main__section-heading">

            <div>
              <span className="service-main__eyebrow">
                <span className="service-main__eyebrow-line" />
                WHAT WE OFFER
              </span>

              <h2>
                Services that keep things <span>running right.</span>
              </h2>

              <p>
                Choose the service you need. Each service includes clear
                information about the work and the next steps.
              </p>
            </div>

            <span className="service-main__count">
              07 SERVICES
            </span>

          </div>

          {/* SERVICE CARDS */}
          <div className="service-main__grid">

            {services.map((service) => {
              const Icon = service.icon;
              const isExpanded = expandedService === service.id;

              return (
                <article
                  className={`service-main__card ${
                    isExpanded ? "is-expanded" : ""
                  }`}
                  key={service.id}
                >

                  <div className="service-main__card-top">

                    <span className="service-main__icon">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>

                    <span className="service-main__tag">
                      {service.tag}
                    </span>

                  </div>

                  <h3>{service.title}</h3>

                  <p className="service-main__card-description">
                    {service.description}
                  </p>

                  {isExpanded && (
                    <div className="service-main__details">

                      <span className="service-main__details-title">
                        SERVICE INCLUDES
                      </span>

                      <ul>
                        {service.details.map((detail) => (
                          <li key={detail}>
                            <CheckCircle2 size={14} />
                            {detail}
                          </li>
                        ))}
                      </ul>

                    </div>
                  )}

                  <button
                    type="button"
                    className="service-main__card-link"
                    onClick={() => toggleService(service.id)}
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? "Show less" : "View service details"}

                    <ChevronDown
                      size={15}
                      className={isExpanded ? "is-rotated" : ""}
                    />
                  </button>

                </article>
              );
            })}

          </div>

          {/* SERVICE NOTE */}
          <div className="service-main__service-note">

            <span className="service-main__note-icon">
              <Clock3 size={18} />
            </span>

            <div>
              <strong>Need help choosing the right service?</strong>

              <p>
                Tell us what you need. We can help you understand the suitable
                service and the next steps before you proceed.
              </p>
            </div>

            <button
              type="button"
              className="service-main__note-enquiry"
              onClick={openWhatsApp}
            >
              Get assistance
              <ArrowUpRight size={15} />
            </button>

          </div>

        </div>
      </section>

    </main>
  );
}

export default ServiceMain;
