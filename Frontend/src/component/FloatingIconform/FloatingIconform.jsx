import React, { useEffect, useRef, useState } from "react";
import { X, Send } from "lucide-react";
import "./FloatingIconform.css";

const WHATSAPP_NUMBER = "919668738265";

const services = [
  "RO Water Purifier Service",
  "Water Purifier Repair",
  "Free Demo",
  "Water Purifier Sales",
  "Water Quality Test",
  "Water Softener Service",
  "AMC Service",
  "Book a Technician",
];

// WhatsApp icon
const WhatsAppIcon = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M20.5 11.7C20.5 16.5 16.6 20.4 11.8 20.4C10.3 20.4 8.9 20 7.6 19.3L3 20.5L4.2 16.1C3.4 14.8 3 13.3 3 11.7C3 6.9 6.9 3 11.8 3C16.6 3 20.5 6.9 20.5 11.7Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />

    <path
      d="M8.4 7.7C8.7 7.4 9.2 7.4 9.5 7.8L10.7 9.7C10.9 10 10.8 10.4 10.5 10.7L9.8 11.4C10.5 12.8 11.6 13.8 13 14.4L13.8 13.5C14.2 13.2 14.5 13.1 14.8 13.3L16.6 14.2C17 14.4 17.1 14.8 17 15.2C16.7 16.4 15.7 17 14.5 16.8C11.1 16.2 7.8 13.2 7.1 9.9C6.8 9 7.4 8.1 8.4 7.7Z"
      fill="currentColor"
    />
  </svg>
);

const FloatingIconform = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedService, setSelectedService] = useState("");

  const containerRef = useRef(null);
  const toggleRef = useRef(null);

  const handleServiceSelect = (service) => {
    setSelectedService(service);

    setMessage(
      `Hi SM ENTERPRISE, I would like to enquire about ${service}. Please provide more details.`
    );
  };

  const handleSendMessage = (e) => {
    e.preventDefault();

    const finalMessage =
      message.trim() ||
      "Hi SM ENTERPRISE, I would like to book a water purifier service.";

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setIsOpen(false);
    setMessage("");
    setSelectedService("");
  };

  // Close on outside click or Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div className="sm-floating-wrapper" ref={containerRef}>
      {/* CHAT POPUP */}
      <section
        id="sm-service-chat"
        className={`sm-chat-panel ${
          isOpen ? "sm-chat-panel-open" : ""
        }`}
        role="dialog"
        aria-label="SM ENTERPRISE service enquiry"
        aria-hidden={!isOpen}
      >
        {/* HEADER */}
        <div className="sm-chat-header">
          <div className="sm-chat-brand">
            <div className="sm-chat-avatar">
              <WhatsAppIcon size={26} />
              <span className="sm-online-dot" />
            </div>

            <div className="sm-chat-brand-text">
              <h3>SM ENTERPRISE</h3>
              <p>WhatsApp service booking</p>
            </div>
          </div>

          <button
            type="button"
            className="sm-chat-header-close"
            aria-label="Close service chat"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => {
              setIsOpen(false);
              toggleRef.current?.focus();
            }}
          >
            <X size={21} />
          </button>
        </div>

        {/* CHAT BODY */}
        <div className="sm-chat-body">
          <div className="sm-chat-welcome">
            <p>
              Hi 👋 Need water purifier sales, paid service,
              free demo or water softener?
            </p>

            <p className="sm-chat-welcome-sub">
              Book on WhatsApp — we'll confirm your slot.
            </p>

            <a
              href="tel:+919668738265"
              className="sm-chat-phone"
              tabIndex={isOpen ? 0 : -1}
            >
              Call +91 96687 38265
            </a>
          </div>

          {/* QUICK SERVICE OPTIONS */}
          <div className="sm-chat-services">
            {services.map((service) => (
              <button
                key={service}
                type="button"
                className={`sm-service-chip ${
                  selectedService === service
                    ? "sm-service-chip-active"
                    : ""
                }`}
                tabIndex={isOpen ? 0 : -1}
                aria-pressed={selectedService === service}
                onClick={() => handleServiceSelect(service)}
              >
                {service}
              </button>
            ))}
          </div>

          {/* MESSAGE INPUT */}
          <form
            className="sm-chat-input-form"
            onSubmit={handleSendMessage}
          >
            <input
              type="text"
              value={message}
              tabIndex={isOpen ? 0 : -1}
              placeholder="Type a message..."
              aria-label="Type your WhatsApp message"
              autoComplete="off"
              onChange={(e) => {
                setMessage(e.target.value);
                setSelectedService("");
              }}
            />

            <button
              type="submit"
              className="sm-chat-send"
              aria-label="Send message on WhatsApp"
              tabIndex={isOpen ? 0 : -1}
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </section>

      {/* FIXED-SIZE FLOATING BUTTON */}
      <button
        ref={toggleRef}
        type="button"
        className={`sm-floating-toggle ${
          isOpen ? "sm-floating-toggle-open" : ""
        }`}
        aria-expanded={isOpen}
        aria-controls="sm-service-chat"
        aria-label={isOpen ? "Close service chat" : "Book service"}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="sm-floating-icon">
          {isOpen ? (
            <X size={23} />
          ) : (
            <WhatsAppIcon size={24} />
          )}
        </span>

        <span className="sm-floating-label">
          {isOpen ? "Close" : "Book service"}
        </span>
      </button>
    </div>
  );
};

export default FloatingIconform;