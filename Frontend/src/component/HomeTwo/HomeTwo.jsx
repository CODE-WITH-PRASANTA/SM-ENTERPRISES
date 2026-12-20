
import React, { useEffect, useRef, useState } from "react";
import "./HomeTwo.css";

const waterData = [
  {
    locality: "Patia",
    area: "Bhubaneswar",
    supply: "Borewell and municipal water mix across residential apartments",
    tds: "350–900",
    verdict: "Water test advised",
    type: "test",
  },
  {
    locality: "Jaydev Vihar",
    area: "Bhubaneswar",
    supply: "Primarily treated municipal supply with local borewell use",
    tds: "150–450",
    verdict: "Check water quality",
    type: "check",
  },
  {
    locality: "CDA",
    area: "Cuttack",
    supply: "Municipal supply with borewell use in selected buildings",
    tds: "180–550",
    verdict: "Water test advised",
    type: "test",
  },
  {
    locality: "Puri Town",
    area: "Puri",
    supply: "Municipal supply and groundwater sources",
    tds: "200–650",
    verdict: "Water test advised",
    type: "test",
  },
  {
    locality: "Civil Township",
    area: "Rourkela",
    supply: "Treated supply with borewell dependency in some properties",
    tds: "160–480",
    verdict: "Check water quality",
    type: "check",
  },
  {
    locality: "Ainthapali",
    area: "Sambalpur",
    supply: "Municipal supply and groundwater in residential areas",
    tds: "180–600",
    verdict: "Water test advised",
    type: "test",
  },
  {
    locality: "Gandhinagar",
    area: "Berhampur",
    supply: "Mixed municipal and borewell water sources",
    tds: "250–750",
    verdict: "Water test advised",
    type: "test",
  },
  {
    locality: "Dhenkanal Town",
    area: "Dhenkanal",
    supply: "Groundwater and local piped water supply",
    tds: "200–650",
    verdict: "Water test advised",
    type: "test",
  },
  {
    locality: "Angul Town",
    area: "Angul",
    supply: "Municipal supply with groundwater use in some localities",
    tds: "180–580",
    verdict: "Check water quality",
    type: "check",
  },
];

const HomeTwo = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const filteredData =
    activeFilter === "all"
      ? waterData
      : waterData.filter((item) => item.type === activeFilter);

  return (
    <section
      className={`HomeTwo ${visible ? "HomeTwo--visible" : ""}`}
      ref={sectionRef}
    >
      <div className="HomeTwo__container">

        {/* TOP INTRO */}
        <div className="HomeTwo__top">
          <div className="HomeTwo__intro">
            <span className="HomeTwo__eyebrow">
              <span className="HomeTwo__eyebrow-line" />
              WATER QUALITY · ODISHA
            </span>

            <h2>
              Water quality changes
              <br className="HomeTwo__desktop-break" /> from one locality
              <br className="HomeTwo__desktop-break" /> to another.
            </h2>

            <p className="HomeTwo__description">
              Your water source matters. Groundwater, borewells and treated
              municipal supplies can have different characteristics. Know
              your water before choosing a purification system.
            </p>
          </div>

          {/* BOOK WATER QUALITY BUTTON */}
          <a
            className="HomeTwo__report-link"
            href="/contact"
            aria-label="Book a water quality test"
          >
            <span>Book a Water Quality Test</span>
            <span className="HomeTwo__report-arrow">↗</span>
          </a>
        </div>

        {/* TABLE HEADING */}
        <div className="HomeTwo__table-heading">
          <div>
            <span className="HomeTwo__section-label">
              LOCALITY INSIGHTS
            </span>
            <h3>Explore water sources across Odisha</h3>
          </div>

          {/* FILTERS */}
          <div
            className="HomeTwo__filters"
            aria-label="Filter localities"
          >
            <button
              type="button"
              className={activeFilter === "all" ? "active" : ""}
              onClick={() => setActiveFilter("all")}
            >
              All areas
            </button>

            <button
              type="button"
              className={activeFilter === "test" ? "active" : ""}
              onClick={() => setActiveFilter("test")}
            >
              Test advised
            </button>

            <button
              type="button"
              className={activeFilter === "check" ? "active" : ""}
              onClick={() => setActiveFilter("check")}
            >
              Check quality
            </button>
          </div>
        </div>

        {/* WATER QUALITY TABLE */}
        <div className="HomeTwo__table-wrap">
          <table className="HomeTwo__table">
            <thead>
              <tr>
                <th>LOCALITY</th>
                <th>TYPICAL WATER SOURCE</th>
                <th>ILLUSTRATIVE TDS RANGE (PPM)</th>
                <th>INITIAL GUIDANCE</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item, index) => (
                <tr
                  key={item.locality}
                  style={{ "--row-index": index }}
                >
                  <td data-label="LOCALITY">
                    <div className="HomeTwo__locality">
                      <strong>{item.locality}</strong>
                      <span>{item.area}</span>
                    </div>
                  </td>

                  <td data-label="TYPICAL WATER SOURCE">
                    <span className="HomeTwo__supply">
                      {item.supply}
                    </span>
                  </td>

                  <td data-label="ILLUSTRATIVE TDS RANGE">
                    <span className="HomeTwo__tds">
                      {item.tds}
                    </span>
                  </td>

                  <td data-label="INITIAL GUIDANCE">
                    <span
                      className={`HomeTwo__verdict HomeTwo__verdict--${item.type}`}
                    >
                      <span className="HomeTwo__verdict-dot" />
                      {item.verdict}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FOOTNOTE */}
        <div className="HomeTwo__footnote">
          <div className="HomeTwo__footnote-mark">i</div>

          <p>
            <strong>Important:</strong> The TDS ranges above are illustrative
            sample values for layout demonstration only. They are not
            verified locality-wise measurements or official Odisha water
            quality records. Actual readings can vary by building, source,
            season and supply conditions. TDS alone cannot determine whether
            RO, UV or another purification method is suitable.
          </p>
        </div>

        {/* BOTTOM CTA */}
        <div className="HomeTwo__bottom">
          <div className="HomeTwo__bottom-copy">
            <span>THE RIGHT PURIFIER STARTS WITH THE RIGHT TEST</span>
            <h3>Don't guess your water quality. Get it tested.</h3>
          </div>

          <a href="/contact" className="HomeTwo__cta">
            <span>Get Your Water Tested</span>
            <span className="HomeTwo__cta-arrow">→</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default HomeTwo;
