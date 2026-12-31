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
  Building2,
  Waves,
  RefreshCw,
  X,
} from "lucide-react";

import "./ServiceareaMain.css";

// =====================================================
// CONFIGURATION
// =====================================================

// Add to your .env file: VITE_API_URL=http://localhost:5000
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";

const WHATSAPP_NUMBER = "919668738265";

// =====================================================
// FALLBACK DATA
// =====================================================

const makeArea = (id, name, description, services, pinCodes = []) => ({
  id,
  name,
  pinCodes,
  tdsMin: null,
  tdsMax: null,
  responseHours: null,
  technicians: null,
  description,
  services,
});

const fallbackCities = [
  {
    id: "bbsr",
    city: "Bhubaneswar",
    region: "Capital Region",
    subtitle: "Smart water solutions across Odisha's capital.",
    areas: [
      makeArea(
        "bbsr-1",
        "Patia",
        "Water purifier installation, maintenance and repair services for residential and commercial properties.",
        ["RO Installation", "RO Repair", "AMC Service"],
        ["751024"]
      ),
      makeArea(
        "bbsr-2",
        "Chandrasekharpur",
        "Professional water purification support for homes, offices and apartments.",
        ["RO Installation", "Filter Replacement", "RO Repair"],
        ["751016"]
      ),
      makeArea(
        "bbsr-3",
        "Khandagiri",
        "Water purifier servicing and maintenance support.",
        ["RO Repair", "AMC Service", "Installation"],
        ["751030"]
      ),
      makeArea(
        "bbsr-4",
        "Jaydev Vihar",
        "Water purifier solutions for homes and businesses.",
        ["RO Installation", "Maintenance", "Repair"],
        ["751013"]
      ),
    ],
  },
  {
    id: "cuttack",
    city: "Cuttack",
    region: "Central Odisha",
    subtitle: "Reliable purifier support throughout Cuttack.",
    areas: [
      makeArea(
        "cut-1",
        "Badambadi",
        "Water purifier installation and service support for local households.",
        ["Installation", "Repair", "AMC"]
      ),
      makeArea(
        "cut-2",
        "College Square",
        "Professional water purifier servicing and maintenance.",
        ["RO Repair", "Filter Replacement"]
      ),
      makeArea(
        "cut-3",
        "Madhupatna",
        "Residential and commercial water purifier services.",
        ["Installation", "Maintenance", "Repair"]
      ),
    ],
  },
  {
    id: "puri",
    city: "Puri",
    region: "Coastal Odisha",
    subtitle: "Water purification services for the coastal region.",
    areas: [
      makeArea(
        "puri-1",
        "Grand Road",
        "Water purifier installation and maintenance services.",
        ["RO Installation", "RO Repair"]
      ),
      makeArea(
        "puri-2",
        "Baliapanda",
        "Purifier maintenance and water quality assessment.",
        ["Water Testing", "Maintenance", "Repair"]
      ),
      makeArea(
        "puri-3",
        "VIP Road",
        "Residential and commercial purifier solutions.",
        ["Installation", "AMC", "Repair"]
      ),
    ],
  },
  {
    id: "rourkela",
    city: "Rourkela",
    region: "Western Odisha",
    subtitle: "Professional purifier solutions across Rourkela.",
    areas: [
      makeArea(
        "rou-1",
        "Civil Township",
        "Water purifier installation and servicing for residential customers.",
        ["Installation", "Repair", "AMC"]
      ),
      makeArea(
        "rou-2",
        "Udit Nagar",
        "Professional water purifier maintenance and repair.",
        ["RO Repair", "Filter Replacement"]
      ),
      makeArea(
        "rou-3",
        "Chhend Colony",
        "Water purification solutions for homes and commercial spaces.",
        ["Installation", "Maintenance"]
      ),
    ],
  },
  {
    id: "sambalpur",
    city: "Sambalpur",
    region: "Western Odisha",
    subtitle: "Dependable water purifier services in Sambalpur.",
    areas: [
      makeArea(
        "sam-1",
        "Ainthapali",
        "Water purifier installation, maintenance and repair support.",
        ["Installation", "RO Repair", "AMC"]
      ),
      makeArea(
        "sam-2",
        "Burla",
        "Professional purifier servicing for residential customers.",
        ["Maintenance", "Filter Replacement"]
      ),
      makeArea(
        "sam-3",
        "Khetrajpur",
        "Water purifier installation and service support.",
        ["Installation", "Repair"]
      ),
    ],
  },
];

// =====================================================
// HELPERS
// =====================================================

const htmlToPlainText = (html = "") => {
  try {
    return (
      new DOMParser()
        .parseFromString(
          String(html).replace(/<\/(p|li|h\d|td)>|<br\s*\/?>/g, "$& "),
          "text/html"
        )
        .body.textContent.replace(/\s+/g, " ")
        .trim()
    );
  } catch {
    return String(html).replace(/<[^>]*>/g, " ").trim();
  }
};

const extractServices = (html = "") => {
  try {
    const doc = new DOMParser().parseFromString(String(html), "text/html");
    const items = Array.from(doc.querySelectorAll("li"))
      .map((li) => li.textContent.trim())
      .filter(Boolean);
    if (items.length > 0) return items;
    const text = htmlToPlainText(html);
    return text ? text.split(/[,;•\n]+/).map((s) => s.trim()).filter(Boolean) : [];
  } catch {
    return [];
  }
};

// Makes backend data safe to display (supports flat MongoDB ServiceArea docs grouped by district)
const normalizeCities = (data) => {
  if (!Array.isArray(data) || data.length === 0) return [];

  // Already grouped format
  if (Array.isArray(data[0].areas)) {
    return data.map((city) => ({
      ...city,
      id: city.id ?? city._id,
      areas: (city.areas || []).map((area) => ({
        ...area,
        id: area.id ?? area._id,
        pinCodes: area.pinCodes || [],
        services: area.services || [],
      })),
    }));
  }

  // Flat MongoDB records from Admin Panel: group by district + state
  const grouped = new Map();

  data.forEach((doc) => {
    const cityName = doc.district || doc.state || "Service Area";
    const key = cityName.toLowerCase();
    if (!grouped.has(key)) {
      grouped.set(key, {
        id: key.replace(/\s+/g, "-"),
        city: cityName,
        region: doc.state || "Odisha",
        subtitle: `Trusted water purifier installation & service across ${cityName}.`,
        areas: [],
      });
    }

    const numericTds = Number(String(doc.inletTds || "").replace(/[^\d.]/g, ""));
    const pinMatch = String(doc.address || "").match(/\b\d{6}\b/g) || [];

    grouped.get(key).areas.push({
      id: doc._id || doc.id,
      name: doc.location || doc.address || cityName,
      pinCodes: pinMatch,
      tdsMin: numericTds > 0 ? numericTds : null,
      tdsMax: numericTds > 0 ? numericTds : null,
      responseHours: doc.response || null,
      technicians: doc.technician || null,
      description: htmlToPlainText(doc.description || ""),
      services: extractServices(doc.availableService || ""),
    });
  });

  return Array.from(grouped.values());
};

const formatTDS = (area) => {
  if (area.tdsMin == null || area.tdsMax == null) {
    return "Check on inspection";
  }

  if (area.tdsMin === area.tdsMax) {
    return `${Number(area.tdsMin).toLocaleString("en-IN")} ppm`;
  }

  const min = Number(area.tdsMin).toLocaleString("en-IN");
  const max = Number(area.tdsMax).toLocaleString("en-IN");

  return `${min}–${max} ppm`;
};

const openWhatsApp = (areaName = "") => {
  const place = areaName ? `${areaName}, ` : "";
  const message = encodeURIComponent(
    `Hello, I want to book water purifier service in ${place}Odisha. Please share the details.`
  );

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
    "_blank",
    "noopener,noreferrer"
  );
};

// =====================================================
// AREA CARD
// =====================================================

function AreaCard({ area, isExpanded, onToggle }) {
  const hasTDS = area.tdsMin != null;
  const roRequired = hasTDS && Number(area.tdsMin) > 500;
  const panelId = `sam-panel-${area.id}`;

  return (
    <article className="sam-area-card">
      <div className="sam-area-top">
        <div>
          <h4>{area.name}</h4>
          <div className="sam-pin">
            <MapPin size={14} />
            {area.pinCodes.length > 0
              ? area.pinCodes.join(" · ")
              : "PIN code not added"}
          </div>
        </div>
        <span className="sam-direction">ODISHA</span>
      </div>

      <div className="sam-area-metrics">
        <div className="sam-metric">
          <span className="sam-metric-label">
            <Activity size={16} />
            Inlet TDS
          </span>
          <strong>{formatTDS(area)}</strong>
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
          <strong>{area.technicians ?? "Contact us"}</strong>
        </div>
      </div>

      <div className="sam-card-divider" />

      <div className={`sam-ro-label ${roRequired ? "warning" : ""}`}>
        {!hasTDS ? (
          <>
            <Activity size={14} />
            TDS test on inspection
          </>
        ) : roRequired ? (
          <>
            <ShieldCheck size={14} />
            RO assessment recommended
          </>
        ) : (
          <>
            <CheckCircle2 size={14} />
            Water assessment available
          </>
        )}
      </div>

      <button
        type="button"
        className="sam-details-btn"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={panelId}
      >
        <span>
          {area.name} service details
          <ArrowUpRight size={17} />
        </span>
        {isExpanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
      </button>

      {isExpanded && (
        <div className="sam-expanded" id={panelId}>
          <p>
            {area.description ||
              "Contact us for service information in this locality."}
          </p>

          <div className="sam-services-title">AVAILABLE SERVICES</div>

          <div className="sam-service-tags">
            {area.services.length > 0 ? (
              area.services.map((service) => (
                <span key={service}>{service}</span>
              ))
            ) : (
              <span>Contact for availability</span>
            )}
          </div>

          <button
            type="button"
            className="sam-expanded-book"
            onClick={() => openWhatsApp(area.name)}
          >
            <Phone size={15} />
            Book service in {area.name}
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </article>
  );
}

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function ServiceareaMain() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCity, setActiveCity] = useState("all");
  const [expandedArea, setExpandedArea] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchServiceAreas = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/service-areas`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch service areas");
        }

        const result = await response.json();
        const data = Array.isArray(result) ? result : result.data;

        setCities(Array.isArray(data) ? normalizeCities(data) : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Service area API error:", err);
        setError(true);
      }

      if (!controller.signal.aborted) setLoading(false);
    };

    fetchServiceAreas();

    return () => controller.abort();
  }, []);

  const totalZones = cities.reduce(
    (total, city) => total + city.areas.length,
    0
  );

  const totalPinCodes = new Set(
    cities.flatMap((city) => city.areas.flatMap((area) => area.pinCodes))
  ).size;

  const filteredCities = useMemo(() => {
    const term = search.toLowerCase().trim();

    return cities
      .filter((city) => activeCity === "all" || city.id === activeCity)
      .map((city) => {
        const cityMatches = [city.city, city.region].some((value) =>
          value?.toLowerCase().includes(term)
        );

        return {
          ...city,
          areas: city.areas.filter(
            (area) =>
              !term ||
              cityMatches ||
              area.name?.toLowerCase().includes(term) ||
              area.pinCodes.some((pin) => String(pin).includes(term))
          ),
        };
      })
      .filter((city) => city.areas.length > 0);
  }, [cities, search, activeCity]);

  const clearFilters = () => {
    setSearch("");
    setActiveCity("all");
  };

  return (
    <div className="sam-page">
      {/* HERO */}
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
                Bringing dependable water purification solutions closer to
                your home and business. Explore our service locations across
                Odisha and find your nearest service area.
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
                <strong>{totalPinCodes}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <main className="sam-main">
        <div className="sam-container">
          <div className="sam-intro-card">
            <div className="sam-intro-content">
              <div className="sam-mini-label">
                <Waves
                  size={14}
                  style={{ display: "inline", marginRight: 6 }}
                />
                WATER CARE NETWORK
              </div>

              <h2>Clean water starts with the right service.</h2>

              <p>
                From installation and maintenance to repairs and filter
                replacements, explore the service locations available in our
                Odisha network. Select your locality to see more details.
              </p>
            </div>

            <div className="sam-intro-icon">
              <Droplets size={52} />
            </div>
          </div>

          {/* SEARCH */}
          <div className="sam-controls">
            <div className="sam-section-title">
              <h2>Explore our locations</h2>
              <p>Find water purifier services near your location.</p>
            </div>

            <div className="sam-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search city, locality or PIN code..."
                aria-label="Search city, locality or PIN code"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>

          {/* CITY FILTERS */}
          <div className="sam-city-filters">
            {[{ id: "all", city: "All Locations" }, ...cities].map((city) => (
              <button
                type="button"
                key={city.id}
                className={`sam-filter ${
                  activeCity === city.id ? "active" : ""
                }`}
                aria-pressed={activeCity === city.id}
                onClick={() => setActiveCity(city.id)}
              >
                {city.city}
              </button>
            ))}
          </div>

          {/* RESULTS */}
          {loading ? (
            <div className="sam-loading" role="status">
              <RefreshCw size={25} />
              <p>Loading service locations...</p>
            </div>
          ) : filteredCities.length > 0 ? (
            filteredCities.map((city) => (
              <section className="sam-city-section" key={city.id}>
                <div className="sam-city-heading">
                  <div className="sam-city-name">
                    <div className="sam-city-icon">
                      <Building2 size={23} />
                    </div>
                    <div>
                      <h3>{city.city}</h3>
                      <p>
                        {city.region || "Odisha"} ·{" "}
                        {city.subtitle || "Water purifier service"}
                      </p>
                    </div>
                  </div>

                  <div className="sam-zone-count">
                    {city.areas.length}{" "}
                    {city.areas.length === 1 ? "zone" : "zones"}
                  </div>
                </div>

                <div className="sam-area-grid">
                  {city.areas.map((area) => (
                    <AreaCard
                      key={area.id}
                      area={area}
                      isExpanded={expandedArea === area.id}
                      onToggle={() =>
                        setExpandedArea(
                          expandedArea === area.id ? null : area.id
                        )
                      }
                    />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="sam-empty">
              <MapPin size={42} />
              <h3>No service area found</h3>
              <p>
                We couldn't find a matching locality. Try another city or PIN
                code.
              </p>
              <button
                type="button"
                className="sam-bottom-btn"
                style={{ margin: "20px auto 0" }}
                onClick={clearFilters}
              >
                Clear filters
                <RefreshCw size={15} />
              </button>
            </div>
          )}

          {/* BOTTOM CTA */}
          <section className="sam-bottom-banner">
            <div>
              <div className="sam-eyebrow">
                <span />
                NEED ASSISTANCE?
              </div>
              <h3>Can't find your locality?</h3>
              <p>
                Get in touch with our team to check service availability in
                your area.
              </p>
            </div>

            <button
              type="button"
              className="sam-bottom-btn"
              onClick={() => openWhatsApp()}
            >
              Contact Our Team
              <ArrowUpRight size={18} />
            </button>
          </section>
        </div>
      </main>

      {/* FLOATING WHATSAPP */}
      <button
        type="button"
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