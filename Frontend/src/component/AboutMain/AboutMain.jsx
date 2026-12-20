import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Droplets,
  BadgeCheck,
  Wrench,
  MapPin,
  Headphones,
  Phone,
  Clock3,
  ChevronRight,
} from "lucide-react";

import "./AboutMain.css";

// ==========================================
// COMPANY DETAILS
// ==========================================

const company = {
  name: "SM ENTERPRISE",
  location: "Odisha",
  address: "Bhubaneswar, Odisha, India",
  phone: "96687 38265",
  phoneLink: "+919668738265",
  whatsapp: "919668738265",
  hours: "Mon – Sun, 09:00 AM – 08:00 PM",
};

// ==========================================
// WHATSAPP CONTACT
// ==========================================

const whatsappMessage = encodeURIComponent(
  "Hello SM ENTERPRISE, I visited your website and would like to know more about your water purifier products and services."
);

const whatsappURL =
  `https://wa.me/${company.whatsapp}?text=${whatsappMessage}`;

// ==========================================
// COMPANY STATISTICS
// ==========================================

const statistics = [
  {
    label: "Homes Served",
    value: 2500,
    suffix: "+",
  },
  {
    label: "Technicians",
    value: 25,
    suffix: "+",
  },
  {
    label: "Localities",
    value: 50,
    suffix: "+",
  },
  {
    label: "Since",
    value: 2020,
    suffix: "",
    isYear: true,
  },
];

// ==========================================
// COMPANY COMMITMENTS
// ==========================================

const commitments = [
  {
    icon: ShieldCheck,
    title: "Professional and experienced technicians",
    description:
      "Our trained technicians focus on identifying the actual problem and providing the right solution. We believe in professional service without unnecessary product replacements.",
  },
  {
    icon: Droplets,
    title: "We recommend the right water purifier",
    description:
      "Different areas of Odisha have different water quality conditions. We understand your water source and recommend a suitable purification system based on your requirements.",
  },
  {
    icon: BadgeCheck,
    title: "Transparent and affordable pricing",
    description:
      "We believe in clear and honest pricing. Our team explains service charges and replacement costs before starting any work, so there are no unexpected bills.",
  },
  {
    icon: Wrench,
    title: "Quality spare parts and accessories",
    description:
      "We use reliable filters, membranes and replacement components to maintain the performance of your water purifier and provide dependable long-term service.",
  },
  {
    icon: MapPin,
    title: "Local service across Odisha",
    description:
      "Our local service approach helps us understand the water quality challenges of different areas in Odisha and provide convenient support for homes and businesses.",
  },
  {
    icon: Headphones,
    title: "Reliable after-sales support",
    description:
      "Our relationship with customers continues after the purchase. We provide maintenance guidance, repair assistance and ongoing support for your water purification system.",
  },
];

// ==========================================
// ANIMATED NUMBER COUNTER
// ==========================================

const AnimatedCounter = ({
  value,
  suffix = "",
  isYear = false,
}) => {
  const counterRef = useRef(null);

  const [count, setCount] = useState(
    isYear ? value : 0
  );

  useEffect(() => {
    const element = counterRef.current;

    if (!element || isYear) return;

    let animationFrame;
    let observer;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      setCount(value);
      return;
    }

    const startAnimation = () => {
      const duration = 2000;
      let startTime = null;

      const animate = (timestamp) => {
        if (startTime === null) {
          startTime = timestamp;
        }

        const progress = Math.min(
          (timestamp - startTime) / duration,
          1
        );

        const easedProgress =
          1 - Math.pow(1 - progress, 3);

        setCount(
          Math.floor(value * easedProgress)
        );

        if (progress < 1) {
          animationFrame =
            requestAnimationFrame(animate);
        } else {
          setCount(value);
        }
      };

      animationFrame =
        requestAnimationFrame(animate);
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => {
      observer?.disconnect();

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [value, isYear]);

  return (
    <span
      ref={counterRef}
      className="sm-about-counter"
      aria-label={`${value}${suffix}`}
    >
      <span aria-hidden="true">
        {isYear
          ? count
          : count.toLocaleString("en-IN")}
        {suffix}
      </span>
    </span>
  );
};

// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const Reveal = ({
  children,
  className = "",
  delay = 0,
}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    element.classList.add("sm-about-reveal");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add(
            "sm-about-reveal-visible"
          );

          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        "--reveal-delay": `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

// ==========================================
// MAIN ABOUT PAGE
// ==========================================

const AboutMain = () => {
  return (
    <main className="sm-about-page">

      {/* ================= HERO SECTION ================= */}

      <section className="sm-about-hero">
        <div className="sm-about-container">

          <nav
            className="sm-about-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link to="/">Home</Link>

            <ChevronRight size={15} />

            <span aria-current="page">
              About
            </span>
          </nav>

          <div className="sm-about-hero-layout">

            <div className="sm-about-hero-content">

              <p className="sm-about-eyebrow">
                SERVING ODISHA
              </p>

              <h1>
                Trusted water purifier sales and
                service across Odisha
              </h1>

              <p className="sm-about-hero-description">
                We are SM ENTERPRISE, an independent
                water purifier sales and service company
                in Odisha. We provide reliable water
                purification solutions, professional
                maintenance and transparent pricing
                for homes and businesses.
              </p>

            </div>

            {/* ANIMATED STATISTICS */}

            <div className="sm-about-stats-card">

              {statistics.map((stat) => (
                <div
                  className="sm-about-stat"
                  key={stat.label}
                >
                  <span className="sm-about-stat-label">
                    {stat.label}
                  </span>

                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    isYear={stat.isYear}
                  />
                </div>
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* ================= COMPANY STORY ================= */}

      <section className="sm-about-story">
        <div className="sm-about-container">

          <div className="sm-about-story-layout">

            <Reveal className="sm-about-story-content">

              <p className="sm-about-small-label">
                OUR STORY
              </p>

              <h2>
                Why we work the way we do
              </h2>

              <p>
                Odisha has different water quality
                conditions across its cities and
                localities. The water in Bhubaneswar,
                Cuttack and surrounding areas can vary
                depending on the water source, hardness
                and mineral content.
              </p>

              <p>
                At SM ENTERPRISE, we focus on
                understanding your water quality and
                identifying the actual problem before
                recommending a water purifier. Our goal
                is to provide the right solution without
                unnecessary expenses.
              </p>

              <p>
                Whether it is a service visit, annual
                maintenance, membrane replacement,
                UV lamp or sediment filter, our team
                explains the charges before starting
                the work.
              </p>

              <p>
                We believe in honest service, quality
                products and long-term customer
                relationships.
              </p>

            </Reveal>

            {/* OFFICE CONTACT CARD */}

            <Reveal
              className="sm-about-office-card"
              delay={100}
            >

              <h3>Where we are</h3>

              <div className="sm-about-office-address">
                <MapPin size={22} />

                <p>
                  <strong>{company.name}</strong>
                  <br />
                  {company.address}
                </p>
              </div>

              <div className="sm-about-office-divider" />

              <div className="sm-about-office-detail">
                <Phone size={19} />

                <div>
                  <span>Phone :- </span>

                  <a href={`tel:${company.phoneLink}`}>
                    {company.phone}
                  </a>
                </div>
              </div>

              <div className="sm-about-office-detail">
                <MapPin size={19} />

                <div>
                  <span>Service Area :- </span>
                  <strong>Odisha</strong>
                </div>
              </div>

              <div className="sm-about-office-detail">
                <Clock3 size={19} />

                <div>
                  <span>Hours :- </span>
                  <strong>{company.hours}</strong>
                </div>
              </div>

              {/* CONTACT OFFICE VIA WHATSAPP */}

              <a
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
                className="sm-about-contact-btn"
                aria-label="Contact SM Enterprise on WhatsApp"
              >
                Contact the office

                <ChevronRight size={18} />
              </a>

            </Reveal>

          </div>
        </div>
      </section>

      {/* ================= SIX COMMITMENTS ================= */}

      <section className="sm-about-commitments">
        <div className="sm-about-container">

          <Reveal className="sm-about-section-heading">

            <p className="sm-about-small-label">
              OUR COMMITMENT
            </p>

            <h2>
              Six rules we hold ourselves to
            </h2>

            <p className="sm-about-section-description">
              Honest service, quality products and
              customer satisfaction are at the heart
              of everything we do.
            </p>

          </Reveal>

          <div className="sm-about-commitment-grid">

            {commitments.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  className="sm-about-card-wrap"
                  delay={index * 70}
                >
                  <article className="sm-about-commitment-card">

                    <div className="sm-about-card-top">

                      <div className="sm-about-icon">
                        <Icon
                          size={26}
                          strokeWidth={1.8}
                        />
                      </div>

                      <span className="sm-about-card-number">
                        0{index + 1}
                      </span>

                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </article>
                </Reveal>
              );
            })}

          </div>
        </div>
      </section>

    </main>
  );
};

export default AboutMain;