
import React, { useEffect, useRef, useState } from "react";
import {
  Phone,
  MessageCircle,
  User,
  Mail,
  List,
  Send,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Droplets,
  Wrench,
} from "lucide-react";

import "./ContactMain.css";

/* =========================================================
   SM ENTERPRISE BUSINESS DETAILS
========================================================= */

const BUSINESS_NAME = "SM ENTERPRISE";

const WHATSAPP_NUMBER = "919668738265";

const PHONE_DISPLAY = "+91 96687 38265";

const PHONE_LINK = "tel:+919668738265";

/* =========================================================
   WATER PURIFIER ENQUIRY SUBJECTS
========================================================= */

const SUBJECTS = [
  "Domestic RO Water Purifier",
  "Commercial RO Water Purifier",
  "Industrial RO Water Purifier",
  "Water Purifier Purchase Enquiry",
  "RO Installation",
  "RO Repair & Maintenance",
  "Filter Replacement",
  "RO Membrane Replacement",
  "Annual Maintenance Contract (AMC)",
  "Water Quality / TDS Enquiry",
  "RO Spare Parts & Accessories",
  "Other Enquiry",
];

const MESSAGE_MAX = 500;

const INITIAL_VALUES = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

/* =========================================================
   FORM VALIDATION
========================================================= */

const validateField = (name, value) => {
  const v = value.trim();

  switch (name) {
    case "name":
      if (!v) return "Please enter your full name.";
      if (v.length < 2) return "Name looks too short.";
      return "";

    case "phone":
      if (!v) return "Please enter your phone number.";
      if (!/^[6-9]\d{9}$/.test(v)) {
        return "Enter a valid 10-digit mobile number.";
      }
      return "";

    case "email":
      if (
        v &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
      ) {
        return "Enter a valid email address.";
      }
      return "";

    case "subject":
      return v ? "" : "Please select an enquiry type.";

    case "message":
      if (!v) return "Please write your message.";
      if (v.length < 10) {
        return "Message should be at least 10 characters.";
      }
      return "";

    default:
      return "";
  }
};

const validateAll = (values) =>
  Object.keys(values).reduce((acc, key) => {
    const error = validateField(key, values[key]);

    return error
      ? { ...acc, [key]: error }
      : acc;
  }, {});

/* =========================================================
   MAIN CONTACT COMPONENT
========================================================= */

const ContactMain = () => {
  const sectionRef = useRef(null);

  const [visible, setVisible] = useState(false);

  const [values, setValues] = useState(INITIAL_VALUES);

  const [errors, setErrors] = useState({});

  const [status, setStatus] = useState("idle");

  /* =====================================================
     SCROLL REVEAL ANIMATION
  ===================================================== */

  useEffect(() => {
    const node = sectionRef.current;

    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  /* =====================================================
     HANDLE INPUT CHANGE
  ===================================================== */

  const handleChange = (e) => {
    const { name } = e.target;

    let { value } = e.target;

    if (name === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    if (name === "message") {
      value = value.slice(0, MESSAGE_MAX);
    }

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    if (status !== "idle") {
      setStatus("idle");
    }
  };

  /* =====================================================
     HANDLE FIELD VALIDATION
  ===================================================== */

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  /* =====================================================
     HANDLE WHATSAPP FORM SUBMISSION
  ===================================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    const foundErrors = validateAll(values);

    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      const firstField = Object.keys(foundErrors)[0];

      document
        .getElementById(`ContactMain-${firstField}`)
        ?.focus();

      return;
    }

    setStatus("sending");

    const whatsappMessage = [
      `Hello ${BUSINESS_NAME},`,
      "",
      "I am interested in your water purifier products and services.",
      "",
      "CUSTOMER DETAILS",
      "------------------------",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email || "Not provided"}`,
      "",
      "ENQUIRY DETAILS",
      "------------------------",
      `Enquiry Type: ${values.subject}`,
      "",
      "Message:",
      values.message,
      "",
      "I found your contact form on the SM ENTERPRISE website.",
    ].join("\n");

    // FIXED: encodeURIComponent (capital C)
    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    try {
      const newWindow = window.open(
        whatsappURL,
        "_blank"
      );

      if (newWindow) {
        newWindow.opener = null;

        setStatus("success");

        setValues(INITIAL_VALUES);

        setErrors({});
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  /* =====================================================
     FIELD CLASS
  ===================================================== */

  const fieldClass = (name) =>
    `ContactMain-control-wrap ${
      errors[name]
        ? "ContactMain-control-wrap-error"
        : ""
    }`;

  /* =====================================================
     JSX
  ===================================================== */

  return (
    <section
      ref={sectionRef}
      className={`ContactMain ${
        visible ? "ContactMain-visible" : ""
      }`}
      aria-labelledby="ContactMain-heading"
    >

      {/* BACKGROUND EFFECTS */}

      <div className="ContactMain-glow ContactMain-glow-one" />

      <div className="ContactMain-glow ContactMain-glow-two" />

      <div className="ContactMain-container">

        {/* SECTION HEADING */}

        <div className="ContactMain-heading-area">

          <span className="ContactMain-eyebrow">
            <span className="ContactMain-eyebrow-line" />
            CONTACT SM ENTERPRISE
          </span>

          <h2
            id="ContactMain-heading"
            className="ContactMain-title"
          >
            Let's Talk About Your{" "}
            <span className="ContactMain-title-accent">
              Water Needs
            </span>
          </h2>

          <p className="ContactMain-text">
            Looking for a reliable water purifier for your
            home, office or business? Contact{" "}
            <strong>SM ENTERPRISE</strong> for product
            enquiries, RO installation, maintenance and
            water purification solutions.
          </p>

        </div>

        {/* MAIN CONTENT */}

        <div className="ContactMain-top">

          {/* LEFT SIDE - CONTACT DETAILS */}

          <div className="ContactMain-info">

            <div className="ContactMain-info-heading">

              <span className="ContactMain-small-label">
                GET IN TOUCH
              </span>

              <h3>
                How can we help you?
              </h3>

              <p>
                Whether you need a new water purifier or
                support for your existing RO system,
                our team is ready to hear from you.
              </p>

            </div>

            {/* CALL */}

            <a
              className="ContactMain-info-item"
              href={PHONE_LINK}
            >

              <span className="ContactMain-info-icon">
                <Phone />
              </span>

              <span className="ContactMain-info-body">

                <span className="ContactMain-info-title">
                  Call Our Team
                </span>

                <span className="ContactMain-info-value">
                  {PHONE_DISPLAY}
                </span>

                <span className="ContactMain-info-hint">
                  Speak with us about your requirements
                </span>

              </span>

              <ArrowUpRight className="ContactMain-info-arrow" />

            </a>

            {/* WHATSAPP */}

            <a
              className="ContactMain-info-item"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >

              <span className="ContactMain-info-icon ContactMain-whatsapp-icon">
                <MessageCircle />
              </span>

              <span className="ContactMain-info-body">

                <span className="ContactMain-info-title">
                  WhatsApp Enquiry
                </span>

                <span className="ContactMain-info-value">
                  {PHONE_DISPLAY}
                </span>

                <span className="ContactMain-info-hint">
                  Send us your product or service enquiry
                </span>

              </span>

              <ArrowUpRight className="ContactMain-info-arrow" />

            </a>

            {/* TRUST CARD */}

            <div className="ContactMain-trust-card">

              <span className="ContactMain-trust-icon">
                <ShieldCheck />
              </span>

              <div>

                <h4>
                  Water Purification Assistance
                </h4>

                <p>
                  Tell us about your water purifier
                  requirements and our team can help
                  you discuss the available options.
                </p>

              </div>

            </div>

            {/* FOOTER TEXT */}

            <div className="ContactMain-info-footer">

              <Droplets />

              <span>
                Better water solutions start with a conversation.
              </span>

            </div>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}

          <div className="ContactMain-card">

            {/* FORM HEADER */}

            <div className="ContactMain-card-head">

              <div className="ContactMain-card-icon">
                <MessageCircle />
              </div>

              <div>

                <span className="ContactMain-small-label">
                  SEND AN ENQUIRY
                </span>

                <h3 className="ContactMain-card-title">
                  Contact <span>Our Team</span>
                </h3>

                <p className="ContactMain-card-subtitle">
                  Share your requirements and continue
                  directly to WhatsApp.
                </p>

              </div>

            </div>

            {/* FORM */}

            <form
              className="ContactMain-form"
              onSubmit={handleSubmit}
              noValidate
            >

              {/* FULL NAME */}

              <div className="ContactMain-field">

                <label
                  className="ContactMain-label"
                  htmlFor="ContactMain-name"
                >
                  Full Name <span>*</span>
                </label>

                <div className={fieldClass("name")}>

                  <User className="ContactMain-control-icon" />

                  <input
                    id="ContactMain-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="ContactMain-control"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.name)}
                  />

                </div>

                {errors.name && (
                  <p className="ContactMain-error" role="alert">
                    {errors.name}
                  </p>
                )}

              </div>

              {/* PHONE NUMBER */}

              <div className="ContactMain-field">

                <label
                  className="ContactMain-label"
                  htmlFor="ContactMain-phone"
                >
                  Phone Number <span>*</span>
                </label>

                <div className={fieldClass("phone")}>

                  <Phone className="ContactMain-control-icon" />

                  <input
                    id="ContactMain-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="Enter 10-digit mobile number"
                    className="ContactMain-control"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.phone)}
                  />

                </div>

                {errors.phone && (
                  <p className="ContactMain-error" role="alert">
                    {errors.phone}
                  </p>
                )}

              </div>

              {/* EMAIL */}

              <div className="ContactMain-field ContactMain-field-full">

                <label
                  className="ContactMain-label"
                  htmlFor="ContactMain-email"
                >
                  Email Address{" "}
                  <span className="ContactMain-optional">
                    (Optional)
                  </span>
                </label>

                <div className={fieldClass("email")}>

                  <Mail className="ContactMain-control-icon" />

                  <input
                    id="ContactMain-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    className="ContactMain-control"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                  />

                </div>

                {errors.email && (
                  <p className="ContactMain-error" role="alert">
                    {errors.email}
                  </p>
                )}

              </div>

              {/* SUBJECT / ENQUIRY TYPE */}

              <div className="ContactMain-field ContactMain-field-full">

                <label
                  className="ContactMain-label"
                  htmlFor="ContactMain-subject"
                >
                  What Are You Looking For? <span>*</span>
                </label>

                <div className={fieldClass("subject")}>

                  <List className="ContactMain-control-icon" />

                  <select
                    id="ContactMain-subject"
                    name="subject"
                    className="ContactMain-control ContactMain-select"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.subject)}
                  >

                    <option value="">
                      Select your enquiry type
                    </option>

                    {SUBJECTS.map((subject) => (
                      <option
                        key={subject}
                        value={subject}
                      >
                        {subject}
                      </option>
                    ))}

                  </select>

                </div>

                {errors.subject && (
                  <p className="ContactMain-error" role="alert">
                    {errors.subject}
                  </p>
                )}

              </div>

              {/* MESSAGE */}

              <div className="ContactMain-field ContactMain-field-full">

                <label
                  className="ContactMain-label"
                  htmlFor="ContactMain-message"
                >
                  Your Requirements <span>*</span>
                </label>

                <div
                  className={`${fieldClass(
                    "message"
                  )} ContactMain-control-wrap-area`}
                >

                  <textarea
                    id="ContactMain-message"
                    name="message"
                    rows={4}
                    maxLength={MESSAGE_MAX}
                    placeholder="Tell us about your water purifier requirements, product, installation or service issue..."
                    className="ContactMain-control ContactMain-textarea"
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                  />

                </div>

                <div className="ContactMain-meta">

                  {errors.message ? (
                    <p className="ContactMain-error" role="alert">
                      {errors.message}
                    </p>
                  ) : (
                    <span />
                  )}

                  <span className="ContactMain-counter">
                    {values.message.length}/{MESSAGE_MAX}
                  </span>

                </div>

              </div>

              {/* SUBMIT BUTTON */}

              <div className="ContactMain-field-full ContactMain-submit-row">

                <button
                  type="submit"
                  className="ContactMain-button"
                  disabled={status === "sending"}
                >

                  <MessageCircle />

                  Continue to WhatsApp

                  <ArrowUpRight className="ContactMain-button-arrow" />

                </button>

                <p className="ContactMain-form-note">
                  <ShieldCheck />

                  Your enquiry will be prepared in WhatsApp
                  for you to review and send.
                </p>

                {/* SUCCESS / ERROR */}

                <div
                  className="ContactMain-status"
                  aria-live="polite"
                >

                  {status === "success" && (
                    <p className="ContactMain-status-success">
                      <CheckCircle2 />

                      WhatsApp opened. Please press Send
                      to deliver your enquiry to SM ENTERPRISE.
                    </p>
                  )}

                  {status === "error" && (
                    <p className="ContactMain-status-error">
                      WhatsApp could not be opened.
                      Please contact us directly at{" "}
                      {PHONE_DISPLAY}.
                    </p>
                  )}

                </div>

              </div>

            </form>

          </div>

        </div>

        {/* BOTTOM WHATSAPP CTA */}

        <div className="ContactMain-bottom">

          <div className="ContactMain-bottom-icon">
            <Wrench />
          </div>

          <div className="ContactMain-bottom-content">

            <span>
              NEED HELP WITH YOUR WATER PURIFIER?
            </span>

            <h3>
              Let's find the right solution for you.
            </h3>

            <p>
              Contact SM ENTERPRISE for product and service enquiries.
            </p>

          </div>

          <a
            className="ContactMain-bottom-button"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hello SM ENTERPRISE, I would like to enquire about your water purifier products and services."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >

            Chat on WhatsApp

            <ArrowUpRight />

          </a>

        </div>

      </div>

    </section>
  );
};

export default ContactMain;
