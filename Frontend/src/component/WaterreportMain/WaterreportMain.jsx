
import React from "react";
import { Link } from "react-router-dom";
import {
  FlaskConical,
  Gauge,
  Droplets,
  ShieldCheck,
  ChevronRight,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import "./WaterreportMain.css";

const PHONE_NUMBER = "919668738265";

const summaryCards = [
  {
    icon: FlaskConical,
    title: "Localities profiled",
    value: "24",
    description:
      "Explore water-quality information across different areas.",
  },
  {
    icon: Gauge,
    title: "Need RO on current readings",
    value: "8 of 24",
    description:
      "Areas where higher TDS readings may require RO treatment.",
  },
  {
    icon: Droplets,
    title: "Hardest water we treat",
    value: "High TDS",
    description:
      "Treatment requirements depend on the source and actual test.",
  },
  {
    icon: ShieldCheck,
    title: "Softest water we treat",
    value: "Low TDS",
    description:
      "UV or UF may be suitable depending on water quality.",
  },
];

const tdsBands = [
  {
    range: "Under 200 ppm",
    recommendation: "UV or UF may be sufficient",
    description:
      "For lower TDS readings, UV or UF may be suitable depending on the microbiological quality and source of water.",
    className: "wr-band-green",
  },
  {
    range: "200–500 ppm",
    recommendation: "UV + UF, RO optional",
    description:
      "Check the complete water report before selecting a purifier. RO may not be necessary for every water source.",
    className: "wr-band-blue",
  },
  {
    range: "500–1200 ppm",
    recommendation: "RO may be required",
    description:
      "Higher TDS readings may require RO treatment. Select the system after checking the complete water analysis.",
    className: "wr-band-yellow",
  },
  {
    range: "Above 1200 ppm",
    recommendation: "RO with suitable pre-treatment",
    description:
      "High TDS water may need an RO system with appropriate pre-treatment and regular maintenance.",
    className: "wr-band-red",
  },
];

const WaterreportMain = () => {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello SM Enterprises, I want to know about water testing and water purifier recommendations."
    );

    window.open(
      `https://wa.me/${PHONE_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="wr-page">

      {/* HERO SECTION */}
      <section className="wr-hero">
        <div className="wr-container">
          <nav className="wr-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={15} />
            <span aria-current="page">Water Report</span>
          </nav>

          <div className="wr-hero-content">
            <span className="wr-eyebrow">
              WATER QUALITY INSIGHTS · ODISHA
            </span>

            <h1>
              Odisha water quality
              <br className="wr-desktop-break" />
              {" "}report, locality by locality
            </h1>

            <p>
              Understand the water quality in your area before choosing a
              purifier. Water conditions can vary by locality and source.
              Explore TDS information and learn which purification technology
              may be suitable for your water supply.
            </p>
          </div>
        </div>
      </section>

      {/* SUMMARY CARDS */}
      <section className="wr-summary-section">
        <div className="wr-container">
          <div className="wr-summary-grid">
            {summaryCards.map((card) => {
              const Icon = card.icon;

              return (
                <article className="wr-summary-card" key={card.title}>
                  <div className="wr-summary-icon">
                    <Icon size={24} strokeWidth={2} />
                  </div>

                  <p className="wr-summary-title">
                    {card.title}
                  </p>

                  <h2>{card.value}</h2>

                  <p className="wr-summary-description">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TDS SECTION */}
      <section className="wr-tds-section">
        <div className="wr-container">
          <div className="wr-section-heading">
            <span className="wr-eyebrow">
              PURIFICATION GUIDE
            </span>

            <h2>What each TDS band actually requires</h2>

            <p>
              The right water purifier depends on the water source and its
              complete quality report. TDS is only one measurement. The
              reading helps guide the technology selection, but it should not
              be the only factor.
            </p>
          </div>

          <div className="wr-tds-grid">
            {tdsBands.map((band) => (
              <article
                className={`wr-tds-card ${band.className}`}
                key={band.range}
              >
                <h3>{band.range}</h3>
                <h4>{band.recommendation}</h4>
                <p>{band.description}</p>
              </article>
            ))}
          </div>

          <div className="wr-note">
            <ShieldCheck size={21} />

            <p>
              <strong>Important:</strong> These are general guidance bands,
              not a substitute for laboratory water testing. TDS alone cannot
              determine whether water is safe to drink.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="wr-cta-section">
        <div className="wr-container">
          <div className="wr-cta-box">
            <div className="wr-cta-content">
              <span>NEED HELP CHOOSING A PURIFIER?</span>

              <h2>
                Know your water before choosing your purifier.
              </h2>

              <p>
                Contact SM Enterprises for water-testing guidance and
                suitable water purification solutions.
              </p>
            </div>

            <button
              type="button"
              className="wr-cta-button"
              onClick={openWhatsApp}
            >
              <MessageCircle size={19} />
              Book a Service
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP BUTTON */}
      <button
        type="button"
        className="wr-floating-button"
        onClick={openWhatsApp}
        aria-label="Book water purifier service on WhatsApp"
      >
        <span className="wr-floating-icon">
          <MessageCircle size={21} />
        </span>

        <span>Book service</span>
      </button>

    </main>
  );
};

export default WaterreportMain;
