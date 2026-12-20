
import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  IndianRupee,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import "./ServiceTwo.css";

const spareParts = [
  {
    name: "Sediment Filter",
    purpose: "Helps reduce visible dust, sand, and suspended particles.",
    interval: "Depends on incoming water quality and usage",
  },
  {
    name: "Pre-Carbon Filter",
    purpose: "Helps reduce chlorine, odour, and certain impurities.",
    interval: "Check during routine maintenance",
  },
  {
    name: "Post-Carbon Filter",
    purpose: "Helps improve the taste and odour of purified water.",
    interval: "Replace when required after inspection",
  },
  {
    name: "RO Membrane",
    purpose: "A key filtration component in an RO water purifier.",
    interval: "Depends on TDS, water quality, and usage",
  },
  {
    name: "UV Lamp",
    purpose: "Used in compatible UV purification systems.",
    interval: "Check lamp condition and operating hours",
  },
  {
    name: "UF Filter",
    purpose: "Used in compatible UF-based purification systems.",
    interval: "Depends on water quality and usage",
  },
  {
    name: "External Pipe & Connectors",
    purpose: "Connections used for water inlet, outlet, and drainage.",
    interval: "Inspect if leakage or wear is noticed",
  },
];

const serviceSteps = [
  {
    number: "01",
    title: "Share your requirement",
    description:
      "Tell us your location in Odisha and explain the purifier issue or service you need.",
  },
  {
    number: "02",
    title: "Inspection & estimate",
    description:
      "The service requirement is assessed and the applicable visit or replacement cost is discussed.",
  },
  {
    number: "03",
    title: "Work with approval",
    description:
      "The service or replacement proceeds after you understand and approve the estimate.",
  },
];

function ServiceTwo() {
  const [openPart, setOpenPart] = useState(null);

  return (
    <section className="service-two">
      <div className="service-two__container">
        <div className="service-two__parts-section">
          <div className="service-two__heading">
            <div>
              <span className="service-two__eyebrow">
                <span />
                PARTS & REPLACEMENTS
              </span>
              <h2>Spare parts & <span>replacement guide.</span></h2>
              <p>
                Understand the common purifier components and why they may
                need attention. The exact part and price are confirmed after
                checking your purifier model.
              </p>
            </div>
            <div className="service-two__heading-icon">
              <ClipboardList size={22} />
            </div>
          </div>

          <div className="service-two__table-wrap">
            <table className="service-two__table">
              <thead>
                <tr>
                  <th>component</th>
                  <th>WHAT IT DOES</th>
                  <th>REPLACEMENT CHECK</th>
                  <th>PRICE</th>
                </tr>
              </thead>
              <tbody>
                {spareParts.map((part, index) => (
                  <tr key={part.name}>
                    <td>
                      <button
                        className="service-two__part-name"
                        type="button"
                        onClick={() =>
                          setOpenPart(openPart === index ? null : index)
                        }
                        aria-expanded={openPart === index}
                      >
                        {part.name}
                        <span>{openPart === index ? "−" : "+"}</span>
                      </button>
                      {openPart === index && (
                        <div className="service-two__mobile-detail">
                          {part.purpose}
                        </div>
                      )}
                    </td>
                    <td>{part.purpose}</td>
                    <td>{part.interval}</td>
                    <td>
                      <span className="service-two__price-label">
                        Confirm price
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="service-two__table-note">
            <ShieldCheck size={15} />
            Part compatibility and pricing depend on the purifier brand, model,
            and current availability. Confirm the estimate before replacement.
          </p>
        </div>

        <div className="service-two__process-section">
          <div className="service-two__heading service-two__process-heading">
            <div>
              <span className="service-two__eyebrow">
                <span />
                HOW IT WORKS
              </span>
              <h2>A straightforward <span>service process.</span></h2>
              <p>
                Clear communication at every step, so you know what is being
                checked and what you are approving.
              </p>
            </div>
          </div>

          <div className="service-two__steps">
            {serviceSteps.map((step) => (
              <article className="service-two__step" key={step.number}>
                <span className="service-two__step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="service-two__enquiry" id="service-enquiry">
          <div className="service-two__enquiry-content">
            <span className="service-two__enquiry-icon">
              <Wrench size={20} />
            </span>
            <div>
              <span className="service-two__enquiry-label">
                NEED SERVICE SUPPORT?
              </span>
              <h2>Let's find the right solution.</h2>
              <p>
                Share your purifier model, service requirement, and location.
                Get clear information before proceeding.
              </p>
            </div>
          </div>

          <a className="service-two__enquiry-button" href="/contact">
            Contact Us <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="service-two__trust-note">
          <CheckCircle2 size={16} />
          <p>
            Service recommendations and replacement requirements are based on
            the purifier model and its actual condition.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ServiceTwo;
