import React, { useEffect, useMemo, useState } from "react";
import {
  MapPin,
  Search,
  Clock3,
  Users,
  ArrowUpRight,
  ArrowRight,
  Droplets,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Phone,
  Activity,
  Navigation,
  Building2,
  Waves,
  RefreshCw,
  X,
} from "lucide-react";

import "./ServiceareaMain.css";

// =====================================================
// BACKEND CONFIGURATION
// =====================================================

// Add this to your .env file:
// VITE_API_URL=http://localhost:5000

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

// WhatsApp number
const WHATSAPP_NUMBER = "919668738265";

// Backend API:
// GET    /api/service-areas
// POST   /api/admin/service-areas
// PUT    /api/admin/service-areas/:id
// DELETE /api/admin/service-areas/:id

// =====================================================
// FALLBACK DATA
// =====================================================

const fallbackCities = [
  {
    id: "bbsr",
    city: "Bhubaneswar",
    region: "Capital Region",
    subtitle: "Smart water solutions across Odisha's capital.",
    areas: [
      {
        id: "bbsr-1",
        name: "Patia",
        pinCodes: ["751024"],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purifier installation, maintenance and repair services for residential and commercial properties.",
        services: ["RO Installation", "RO Repair", "AMC Service"],
      },
      {
        id: "bbsr-2",
        name: "Chandrasekharpur",
        pinCodes: ["751016"],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Professional water purification support for homes, offices and apartments.",
        services: ["RO Installation", "Filter Replacement", "RO Repair"],
      },
      {
        id: "bbsr-3",
        name: "Khandagiri",
        pinCodes: ["751030"],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purifier servicing and maintenance support.",
        services: ["RO Repair", "AMC Service", "Installation"],
      },
      {
        id: "bbsr-4",
        name: "Jaydev Vihar",
        pinCodes: ["751013"],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purifier solutions for homes and businesses.",
        services: ["RO Installation", "Maintenance", "Repair"],
      },
    ],
  },

  {
    id: "cuttack",
    city: "Cuttack",
    region: "Central Odisha",
    subtitle: "Reliable purifier support throughout Cuttack.",
    areas: [
      {
        id: "cut-1",
        name: "Badambadi",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purifier installation and service support for local households.",
        services: ["Installation", "Repair", "AMC"],
      },
      {
        id: "cut-2",
        name: "College Square",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Professional water purifier servicing and maintenance.",
        services: ["RO Repair", "Filter Replacement"],
      },
      {
        id: "cut-3",
        name: "Madhupatna",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Residential and commercial water purifier services.",
        services: ["Installation", "Maintenance", "Repair"],
      },
    ],
  },

  {
    id: "puri",
    city: "Puri",
    region: "Coastal Odisha",
    subtitle: "Water purification services for the coastal region.",
    areas: [
      {
        id: "puri-1",
        name: "Grand Road",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purifier installation and maintenance services.",
        services: ["RO Installation", "RO Repair"],
      },
      {
        id: "puri-2",
        name: "Baliapanda",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Purifier maintenance and water quality assessment.",
        services: ["Water Testing", "Maintenance", "Repair"],
      },
      {
        id: "puri-3",
        name: "VIP Road",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Residential and commercial purifier solutions.",
        services: ["Installation", "AMC", "Repair"],
      },
    ],
  },

  {
    id: "rourkela",
    city: "Rourkela",
    region: "Western Odisha",
    subtitle: "Professional purifier solutions across Rourkela.",
    areas: [
      {
        id: "rou-1",
        name: "Civil Township",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purifier installation and servicing for residential customers.",
        services: ["Installation", "Repair", "AMC"],
      },
      {
        id: "rou-2",
        name: "Udit Nagar",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Professional water purifier maintenance and repair.",
        services: ["RO Repair", "Filter Replacement"],
      },
      {
        id: "rou-3",
        name: "Chhend Colony",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purification solutions for homes and commercial spaces.",
        services: ["Installation", "Maintenance"],
      },
    ],
  },

  {
    id: "sambalpur",
    city: "Sambalpur",
    region: "Western Odisha",
    subtitle: "Dependable water purifier services in Sambalpur.",
    areas: [
      {
        id: "sam-1",
        name: "Ainthapali",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purifier installation, maintenance and repair support.",
        services: ["Installation", "RO Repair", "AMC"],
      },
      {
        id: "sam-2",
        name: "Burla",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Professional purifier servicing for residential customers.",
        services: ["Maintenance", "Filter Replacement"],
      },
      {
        id: "sam-3",
        name: "Khetrajpur",
        pinCodes: [],
        tdsMin: null,
        tdsMax: null,
        responseHours: null,
        technicians: null,
        description:
          "Water purifier installation and service support.",
        services: ["Installation", "Repair"],
      },
    ],
  },
];

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function ServiceareaMain() {
  const [cities, setCities] = useState(fallbackCities);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCity, setActiveCity] = useState("all");
  const [expandedArea, setExpandedArea] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState(false);

  // Fetch backend data
  const fetchServiceAreas = async () => {
    try {
      setError(false);

      const response = await fetch(
        `${API_BASE_URL}/api/service-areas`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch service areas");
      }

      const result = await response.json();

      const data = Array.isArray(result)
        ? result
        : result.data;

      if (Array.isArray(data) && data.length > 0) {
        setCities(data);
      } else {
        setCities(fallbackCities);
      }
    } catch (err) {
      console.error("Service area API error:", err);
      setCities(fallbackCities);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServiceAreas();
  }, []);

  // Calculate dynamic statistics
  const totalZones = cities.reduce(
    (total, city) => total + (city.areas?.length || 0),
    0
  );

  const totalLocalities = cities.reduce(
    (total, city) =>
      total +
      (city.areas || []).reduce(
        (sum, area) => sum + (area.pinCodes?.length || 0),
        0
      ),
    0
  );

  // Search and filtering
  const filteredCities = useMemo(() => {
    return cities
      .filter((city) => {
        const matchesCity =
          activeCity === "all" || city.id === activeCity;

        const searchTerm = search.toLowerCase().trim();

        const matchesSearch =
          !searchTerm ||
          city.city?.toLowerCase().includes(searchTerm) ||
          city.region?.toLowerCase().includes(searchTerm) ||
          city.areas?.some(
            (area) =>
              area.name?.toLowerCase().includes(searchTerm) ||
              area.pinCodes?.some((pin) =>
                String(pin).includes(searchTerm)
              )
          );

        return matchesCity && matchesSearch;
      })
      .map((city) => ({
        ...city,
        areas: city.areas.filter((area) => {
          if (!search.trim()) return true;

          const term = search.toLowerCase();

          return (
            city.city?.toLowerCase().includes(term) ||
            area.name?.toLowerCase().includes(term) ||
            area.pinCodes?.some((pin) =>
              String(pin).includes(term)
            )
          );
        }),
      }))
      .filter((city) => city.areas.length > 0);
  }, [cities, search, activeCity]);

  const visibleCities = showAll
    ? filteredCities
    : filteredCities;

  const openWhatsApp = (area = "") => {
    const message = encodeURIComponent(
      `Hello, I want to book water purifier service in ${area ? `${area}, ` : ""}Odisha. Please share the details.`
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const formatTDS = (area) => {
    if (
      area.tdsMin == null ||
      area.tdsMax == null
    ) {
      return "Check on inspection";
    }

    return `${Number(area.tdsMin).toLocaleString("en-IN")}–${Number(area.tdsMax).toLocaleString("en-IN")} ppm`;
  };

  const needsRO = (area) => {
    return (
      area.tdsMin != null &&
      Number(area.tdsMin) > 500
    );
  };

  return (
    <div className="sam-page">

      {/* HERO SECTION */}

      <section className="sam-hero">
        <div className="sam-container">

          <div className="sam-breadcrumb">
            <span>Home</span>
            <ArrowRight size={13} />
            <strong>Service Areas</strong>
          </div>

          <div className="sam-hero-layout">

            <div>
              <div className="sam-eyebrow">
                <span />
                ODISHA SERVICE NETWORK
              </div>

              <h1>
                Water purifier service
                <br />
                across <span>Odisha.</span>
              </h1>

              <p className="sam-hero-description">
                Bringing dependable water purification solutions
                closer to your home and business. Explore our
                service locations across Odisha and find your
                nearest service area.
              </p>
            </div>

            <div className="sam-stats">

              <div className="sam-stat">
                <span>Cities</span>
                <strong>{cities.length}</strong>
              </div>

              <div className="sam-stat">
                <span>Service zones</span>
                <strong>{totalZones}</strong>
              </div>

              <div className="sam-stat">
                <span>PIN codes</span>
                <strong>{totalLocalities}</strong>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}

      <main className="sam-main">
        <div className="sam-container">

          {/* INTRO BANNER */}

          <div className="sam-intro-card">

            <div className="sam-intro-content">
              <div className="sam-mini-label">
                <Waves size={13} style={{ display: "inline", marginRight: 6 }} />
                WATER CARE NETWORK
              </div>

              <h2>
                Clean water starts with the right service.
              </h2>

              <p>
                From installation and maintenance to repairs
                and filter replacements, explore the service
                locations available in our Odisha network.
                Select your locality to see more details.
              </p>
            </div>

            <div className="sam-intro-icon">
              <Droplets size={52} />
            </div>

          </div>

          {/* SEARCH AND FILTER */}

          <div className="sam-controls">

            <div className="sam-section-title">
              <h2>Explore our locations</h2>
              <p>
                Find water purifier services near your location.
              </p>
            </div>

            <div className="sam-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search city, locality or PIN code..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowAll(true);
                }}
              />

              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={17} />
                </button>
              )}
            </div>

          </div>

          {/* CITY FILTERS */}

          <div className="sam-city-filters">

            <button
              className={`sam-filter ${activeCity === "all" ? "active" : ""}`}
              onClick={() => setActiveCity("all")}
            >
              All Locations
            </button>

            {cities.map((city) => (
              <button
                key={city.id}
                className={`sam-filter ${activeCity === city.id ? "active" : ""}`}
                onClick={() => {
                  setActiveCity(city.id);
                  setShowAll(true);
                }}
              >
                {city.city}
              </button>
            ))}

          </div>

          {/* API NOTICE */}

          {error && (
            <div className="sam-api-notice">
              Showing demonstration data because the service-area
              API is not connected. Connect your backend to display
              live admin-managed information.
            </div>
          )}

          {/* LOADING */}

          {loading ? (
            <div className="sam-loading">
              <RefreshCw size={25} />
              <p>Loading service locations...</p>
            </div>
          ) : (

            <>

              {/* CITY SECTIONS */}

              {visibleCities.length > 0 ? (

                visibleCities.map((city) => (

                  <section
                    className="sam-city-section"
                    key={city.id}
                  >

                    <div className="sam-city-heading">

                      <div className="sam-city-name">

                        <div className="sam-city-icon">
                          <Building2 size={23} />
                        </div>

                        <div>
                          <h3>{city.city}</h3>
                          <p>
                            {city.region || "Odisha"} ·
                            {" "}
                            {city.subtitle || "Water purifier service"}
                          </p>
                        </div>

                      </div>

                      <div className="sam-zone-count">
                        {city.areas.length} zones
                      </div>

                    </div>

                    {/* AREA CARDS */}

                    <div className="sam-area-grid">

                      {city.areas.map((area) => {

                        const isExpanded =
                          expandedArea === area.id;

                        const roRequired = needsRO(area);

                        return (

                          <article
                            className="sam-area-card"
                            key={area.id}
                          >

                            <div className="sam-area-top">

                              <div>
                                <h4>{area.name}</h4>

                                <div className="sam-pin">

                                  <MapPin size={12} />

                                  {area.pinCodes?.length > 0
                                    ? area.pinCodes.join(" · ")
                                    : "PIN code not added"}

                                </div>
                              </div>

                              <span className="sam-direction">
                                ODISHA
                              </span>

                            </div>

                            {/* AREA INFORMATION */}

                            <div className="sam-area-metrics">

                              <div className="sam-metric">
                                <span className="sam-metric-label">
                                  <Activity size={16} />
                                  Inlet TDS
                                </span>

                                <strong>
                                  {formatTDS(area)}
                                </strong>
                              </div>

                              <div className="sam-metric">
                                <span className="sam-metric-label">
                                  <Clock3 size={16} />
                                  Response
                                </span>

                                <strong>
                                  {area.responseHours != null
                                    ? `${area.responseHours} hours`
                                    : "Confirm availability"}
                                </strong>
                              </div>

                              <div className="sam-metric">
                                <span className="sam-metric-label">
                                  <Users size={16} />
                                  Technicians
                                </span>

                                <strong>
                                  {area.technicians ?? "Contact us"}
                                </strong>
                              </div>

                            </div>

                            <div className="sam-card-divider" />

                            {/* RO STATUS */}

                            <div className={`sam-ro-label ${
                              roRequired ? "warning" : ""
                            }`}>

                              {area.tdsMin == null
                                ? (
                                  <>
                                    <Activity size={12} />
                                    TDS test on inspection
                                  </>
                                )
                                : roRequired
                                  ? (
                                    <>
                                      <ShieldCheck size={12} />
                                      RO assessment recommended
                                    </>
                                  )
                                  : (
                                    <>
                                      <CheckCircle2 size={12} />
                                      Water assessment available
                                    </>
                                  )}

                            </div>

                            {/* DETAILS BUTTON */}

                            <button
                              className="sam-details-btn"
                              onClick={() =>
                                setExpandedArea(
                                  isExpanded ? null : area.id
                                )
                              }
                            >

                              <span>
                                {area.name} service details
                                <ArrowUpRight size={17} />
                              </span>

                              {isExpanded
                                ? <ChevronUp size={17} />
                                : <ChevronDown size={17} />}

                            </button>

                            {/* EXPANDABLE DETAILS */}

                            {isExpanded && (

                              <div className="sam-expanded">

                                <p>
                                  {area.description ||
                                    "Contact us for service information in this locality."}
                                </p>

                                <div className="sam-services-title">
                                  AVAILABLE SERVICES
                                </div>

                                <div className="sam-service-tags">

                                  {(area.services || []).map(
                                    (service, index) => (
                                      <span key={index}>
                                        {service}
                                      </span>
                                    )
                                  )}

                                  {(!area.services ||
                                    area.services.length === 0) && (
                                    <span>Contact for availability</span>
                                  )}

                                </div>

                                <button
                                  className="sam-expanded-book"
                                  onClick={() =>
                                    openWhatsApp(area.name)
                                  }
                                >
                                  <Phone size={15} />
                                  Book service in {area.name}
                                  <ArrowRight size={15} />
                                </button>

                              </div>

                            )}

                          </article>

                        );

                      })}

                    </div>

                  </section>

                ))

              ) : (

                <div className="sam-empty">
                  <MapPin size={42} />
                  <h3>No service area found</h3>
                  <p>
                    We couldn't find a matching locality.
                    Try another city or PIN code.
                  </p>

                  <button
                    className="sam-bottom-btn"
                    style={{ margin: "20px auto 0" }}
                    onClick={() => {
                      setSearch("");
                      setActiveCity("all");
                    }}
                  >
                    Clear filters
                    <RefreshCw size={15} />
                  </button>
                </div>

              )}

            </>

          )}

          {/* BOTTOM CTA */}

          <section className="sam-bottom-banner">

            <div>
              <div className="sam-eyebrow">
                <span />
                NEED ASSISTANCE?
              </div>

              <h3>
                Can't find your locality?
              </h3>

              <p>
                Get in touch with our team to check service
                availability in your area.
              </p>
            </div>

            <button
              className="sam-bottom-btn"
              onClick={() => openWhatsApp()}
            >
              Contact Our Team
              <ArrowUpRight size={18} />
            </button>

          </section>

        </div>
      </main>

      {/* FLOATING WHATSAPP BUTTON */}

      <button
        className="sam-whatsapp"
        onClick={() => openWhatsApp()}
        aria-label="Book water purifier service on WhatsApp"
      >

        <span className="sam-whatsapp-icon">
          <Phone size={19} />
        </span>

        Book Service

      </button>

    </div>
  );
}