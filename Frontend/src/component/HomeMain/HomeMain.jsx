
import React, { useEffect, useRef, useState } from "react";


import "./HomeMain.css";

const SLIDES = [
  {
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Herosection_image.webp',
    title: "The purity your family deserves",
    text: "Clean, safe and great-tasting drinking water for every home.",
  },
  {
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Herosection_img2.webp',
    title: "Every drop, carefully purified",
    text: "Multi-stage RO filtration that helps reduce unwanted impurities.",
  },
  {
    image: 'https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/Herosection_img3.webp',
    title: "A healthier tomorrow starts with water",
    text: "Reliable systems for modern homes and commercial spaces.",
  },
];

const SERVICES = [
  "Domestic RO Water Purifier",
  "Commercial RO Water Purifier",
  "Water Purifier Installation",
  "Water Purifier Repair",
  "Water Purifier AMC",
  "Water Cooler",
  "General Enquiry",
];

const Hero = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);

  const move = (step) => {
    setActive((current) => (current + step + SLIDES.length) % SLIDES.length);
  };

  return (
    <section
      id="home"
      className="hm-hero"
      aria-roledescription="carousel"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (startX.current === null) return;

        const dx = e.changedTouches[0].clientX - startX.current;

        if (Math.abs(dx) > 50) {
          move(dx < 0 ? 1 : -1);
        }

        startX.current = null;
      }}
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide.title}
          className={`hm-slide ${index === active ? "is-active" : ""}`}
          aria-hidden={index !== active}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}

      <div className="hm-hero-copy" key={active}>
        <span className="hm-hero-kicker">
          <span className="hm-kicker-line" />
          PURE WATER. BETTER LIVING.
        </span>

        <h1>{SLIDES[active].title}</h1>

        <p>{SLIDES[active].text}</p>

        <a href="/contact" className="hm-btn">
          Explore solutions
          <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="hm-dots" aria-label="Choose hero slide">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
          >
            {index === active && (
              <i
                key={active}
                style={{
                  animationPlayState: paused ? "paused" : "running",
                }}
                onAnimationEnd={() => move(1)}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

const QuickEnquiry = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pincode: "",
    service: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "phone" || name === "pincode") {
      const digits = value.replace(/\D/g, "");
      const limit = name === "phone" ? 10 : 6;

      setFormData((current) => ({
        ...current,
        [name]: digits.slice(0, limit),
      }));

      return;
    }

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    /*
      Connect your enquiry API or backend here.
      This component currently handles the form UI only.
    */

    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div
      className="hm-enquiry-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="hm-enquiry-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hm-enquiry-title"
      >
        <div className="hm-enquiry-header">
          <div className="hm-enquiry-heading">
            <span className="hm-enquiry-eyebrow">
              <span />
              QUICK ENQUIRY
            </span>

            <h2 id="hm-enquiry-title">Book a water purifier service</h2>

            <p>
              Share your details and let us know how we can help.
            </p>
          </div>

          <button
            type="button"
            className="hm-enquiry-close"
            onClick={onClose}
            aria-label="Close enquiry form"
          >
            ×
          </button>
        </div>

        {submitted ? (
          <div className="hm-enquiry-success">
            <div className="hm-success-icon">✓</div>
            <h3>Thank you for your interest!</h3>
            <p>
              Your details have been entered. Please connect this form to
              your enquiry API to receive submissions.
            </p>
            <button type="button" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form className="hm-enquiry-form" onSubmit={handleSubmit}>
            <div className="hm-form-field">
              <label htmlFor="hm-name">NAME</label>
              <input
                id="hm-name"
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
                autoFocus
              />
            </div>

            <div className="hm-form-field">
              <label htmlFor="hm-phone">PHONE</label>
              <input
                id="hm-phone"
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />
            </div>

            <div className="hm-form-field">
              <label htmlFor="hm-pincode">PINCODE</label>
              <input
                id="hm-pincode"
                type="text"
                name="pincode"
                placeholder="6-digit pincode"
                value={formData.pincode}
                onChange={handleChange}
                autoComplete="postal-code"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                required
              />
            </div>

            <div className="hm-form-field">
              <label htmlFor="hm-service">SERVICE</label>
              <select
                id="hm-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                {SERVICES.map((service) => (
                  <option value={service} key={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="hm-enquiry-submit">
              Submit enquiry
              <span aria-hidden="true">→</span>
            </button>

            <p className="hm-enquiry-footnote">
              Please provide accurate details so your enquiry can be handled
              smoothly.
            </p>
          </form>
        )}
      </section>
    </div>
  );
};

const HomeMain = () => {
  const [showEnquiry, setShowEnquiry] = useState(false);

  useEffect(() => {
    const storageKey = "hm_quick_enquiry_seen";

    try {
      if (sessionStorage.getItem(storageKey)) return;

      const timer = window.setTimeout(() => {
        setShowEnquiry(true);
        sessionStorage.setItem(storageKey, "true");
      }, 900);

      return () => window.clearTimeout(timer);
    } catch {
      const timer = window.setTimeout(() => {
        setShowEnquiry(true);
      }, 900);

      return () => window.clearTimeout(timer);
    }
  }, []);

  const closeEnquiry = React.useCallback(() => {
    setShowEnquiry(false);
  }, []);

  return (
    <div className="HomeMain">
      <main>
        <Hero />
      </main>

      <QuickEnquiry
        open={showEnquiry}
        onClose={closeEnquiry}
      />
    </div>
  );
};

export default HomeMain;
