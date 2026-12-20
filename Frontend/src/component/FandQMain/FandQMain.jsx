
import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  Search,
  MessageCircle,
  Droplets,
  ShieldCheck,
  Wrench,
  MapPin,
  Truck,
  HelpCircle,
  CheckCircle2,
  Zap,
} from "lucide-react";
import "./FandQMain.css";

const WHATSAPP_NUMBER = "919668738265";

const FAQ_DATA = [
  {
    category: "Water Purifiers",
    icon: "water",
    question: "What types of water purifiers does SM ENTERPRISE offer?",
    answer:
      "SM ENTERPRISE offers different water-purification options for homes and businesses, including Domestic RO, RO+UV+UF, Copper RO, Alkaline RO, UV Inline and Gravity Non-Electric purifiers. The right option depends on your water source and water quality.",
  },
  {
    category: "Water Purifiers",
    icon: "water",
    question: "Which water purifier is suitable for my home?",
    answer:
      "The best purifier depends on your water source, TDS level and daily water requirements. RO-based systems may be suitable for some high-TDS sources, while UV or UF-based options may suit other water conditions. Contact us to discuss your water source before choosing a model.",
  },
  {
    category: "Water Purifiers",
    icon: "water",
    question: "What is the difference between RO, UV and UF purification?",
    answer:
      "RO uses a membrane to reduce dissolved impurities, UV uses ultraviolet light to help inactivate microorganisms, and UF uses a membrane to filter suspended particles and certain microorganisms. Some purifiers combine these technologies for multiple stages of purification.",
  },
  {
    category: "Water Purifiers",
    icon: "water",
    question: "Do you provide water testing before recommending a purifier?",
    answer:
      "Water quality is an important factor when selecting a purifier. Contact SM ENTERPRISE to ask about water-testing assistance in your area and recommendations based on your water source.",
  },
  {
    category: "Commercial RO",
    icon: "commercial",
    question: "Do you provide commercial and industrial RO plants?",
    answer:
      "Yes. SM ENTERPRISE deals in commercial RO solutions, including systems with capacities such as 50 LPH and 100 LPH. The suitable capacity depends on your daily water demand and application.",
  },
  {
    category: "Commercial RO",
    icon: "commercial",
    question: "Where can commercial RO plants be used?",
    answer:
      "Commercial RO systems can be considered for offices, institutions, restaurants, commercial spaces and other facilities that require a regular purified-water supply. Contact us with your approximate daily requirement so we can discuss a suitable solution.",
  },
  {
    category: "Other Appliances",
    icon: "appliance",
    question: "Does SM ENTERPRISE sell water coolers?",
    answer:
      "Yes. Water coolers are among the product categories offered by SM ENTERPRISE. Contact us to check available models, capacity options and suitability for your home, office or commercial space.",
  },
  {
    category: "Other Appliances",
    icon: "appliance",
    question: "Do you also offer kitchen appliances?",
    answer:
      "Yes. Along with water-purification products, SM ENTERPRISE also deals in kitchen appliances such as chimneys and cooktops. Contact us for product details and current availability.",
  },
  {
    category: "Installation & Service",
    icon: "service",
    question: "Do you provide purifier installation support?",
    answer:
      "Installation support can be discussed when you enquire about a product. Please share your location and the product model so our team can confirm the available installation arrangements.",
  },
  {
    category: "Installation & Service",
    icon: "service",
    question: "How can I request servicing or maintenance?",
    answer:
      "For servicing or maintenance enquiries, contact SM ENTERPRISE on WhatsApp. Share your product type, model, issue and location so the team can guide you about the next steps and service availability.",
  },
  {
    category: "Installation & Service",
    icon: "service",
    question: "What warranty is available on the products?",
    answer:
      "Warranty coverage depends on the product and its manufacturer. Please check the warranty documentation supplied with your product or contact us with the model details to understand the applicable warranty terms.",
  },
  {
    category: "Installation & Service",
    icon: "service",
    question: "What should I do if my product arrives damaged?",
    answer:
      "Please contact us as soon as possible after receiving a damaged product. Keep the packaging, invoice and product photographs available so the team can review your concern and explain the applicable replacement or support process.",
  },
  {
    category: "Delivery & Locations",
    icon: "location",
    question: "Which areas of Odisha does SM ENTERPRISE serve?",
    answer:
      "Our Odisha-focused service areas include Bhubaneswar (Patia and Jaydev Vihar), Cuttack (CDA), Puri Town, Rourkela (Civil Township), Sambalpur (Ainthapali), Berhampur (Gandhinagar), Dhenkanal Town and Angul Town. Availability may vary by product and service, so please confirm your exact location with our team.",
  },
  {
    category: "Delivery & Locations",
    icon: "location",
    question: "Can I enquire from a location outside these areas?",
    answer:
      "Yes. You can still contact SM ENTERPRISE with your town, PIN code and product requirement. Our team can confirm whether delivery or service support is available at your location.",
  },
  {
    category: "Orders & Enquiries",
    icon: "order",
    question: "How can I get a product price or quotation?",
    answer:
      "Send us the product name, model (if known), quantity and delivery location through WhatsApp. Our team can guide you about the available options and quotation.",
  },
  {
    category: "Orders & Enquiries",
    icon: "order",
    question: "How can I contact SM ENTERPRISE directly?",
    answer:
      "You can contact us through WhatsApp at 9668738265. Share your product enquiry, service requirement or location, and our team will guide you.",
  },
];

const CATEGORIES = [
  "All Questions",
  "Water Purifiers",
  "Commercial RO",
  "Other Appliances",
  "Installation & Service",
  "Delivery & Locations",
  "Orders & Enquiries",
];

const getIcon = (type) => {
  switch (type) {
    case "water":
      return <Droplets />;
    case "commercial":
      return <Zap />;
    case "appliance":
      return <ShieldCheck />;
    case "service":
      return <Wrench />;
    case "location":
      return <MapPin />;
    case "order":
      return <Truck />;
    default:
      return <HelpCircle />;
  }
};

const FandQMain = () => {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [openIndex, setOpenIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFAQs = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return FAQ_DATA.filter((item) => {
      const categoryMatch =
        activeCategory === "All Questions" ||
        item.category === activeCategory;

      const searchMatch =
        !search ||
        item.question.toLowerCase().includes(search) ||
        item.answer.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchTerm]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenIndex(0);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setOpenIndex(0);
  };

  // WhatsApp contact: +91 9668738265
  const openWhatsApp = () => {
    const message =
      "Hello SM ENTERPRISE, I have a question about your products and services. Please assist me.";

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      className="FandQMain"
      aria-labelledby="FandQMain-heading"
    >
      {/* Background decoration */}
      <div className="FandQMain-glow FandQMain-glow-one" />
      <div className="FandQMain-glow FandQMain-glow-two" />

      <div className="FandQMain-container">

        {/* Header */}
        <div className="FandQMain-header">
          <span className="FandQMain-eyebrow">
            <span className="FandQMain-eyebrow-line" />
            HELP & SUPPORT
            <span className="FandQMain-eyebrow-line" />
          </span>

          <h1
            id="FandQMain-heading"
            className="FandQMain-title"
          >
            Frequently Asked{" "}
            <span className="FandQMain-title-accent">
              Questions
            </span>
          </h1>

          <p className="FandQMain-description">
            Everything you need to know about SM ENTERPRISE water purifiers,
            commercial RO systems, home appliances, installation and service
            support across Odisha.
          </p>

          <div className="FandQMain-header-badges">
            <span>
              <Droplets />
              Water Purification
            </span>

            <span>
              <ShieldCheck />
              Product Guidance
            </span>

            <span>
              <MapPin />
              Odisha Service Areas
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="FandQMain-search-wrap">
          <div className="FandQMain-search">
            <Search className="FandQMain-search-icon" />

            <input
              type="search"
              placeholder="Search your question here..."
              value={searchTerm}
              onChange={handleSearch}
              aria-label="Search frequently asked questions"
            />

            {searchTerm && (
              <button
                type="button"
                className="FandQMain-search-clear"
                onClick={() => {
                  setSearchTerm("");
                  setOpenIndex(0);
                }}
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>

          <p className="FandQMain-search-hint">
            Find quick answers about products, service, delivery and more.
          </p>
        </div>

        {/* Main FAQ layout */}
        <div className="FandQMain-content">

          {/* Categories */}
          <aside className="FandQMain-sidebar">
            <div className="FandQMain-sidebar-heading">
              <span className="FandQMain-sidebar-icon">
                <HelpCircle />
              </span>

              <div>
                <h2>Browse Topics</h2>
                <p>Choose a category</p>
              </div>
            </div>

            <div className="FandQMain-categories">
              {CATEGORIES.map((category) => {
                const count =
                  category === "All Questions"
                    ? FAQ_DATA.length
                    : FAQ_DATA.filter(
                        (item) => item.category === category
                      ).length;

                return (
                  <button
                    type="button"
                    key={category}
                    className={`FandQMain-category ${
                      activeCategory === category
                        ? "FandQMain-category-active"
                        : ""
                    }`}
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={activeCategory === category}
                  >
                    <span className="FandQMain-category-name">
                      {category === "All Questions" ? (
                        <HelpCircle />
                      ) : (
                        getIcon(
                          FAQ_DATA.find(
                            (item) => item.category === category
                          )?.icon
                        )
                      )}

                      {category}
                    </span>

                    <span className="FandQMain-category-count">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sidebar WhatsApp */}
            <div className="FandQMain-sidebar-help">
              <span className="FandQMain-help-icon">
                <MessageCircle />
              </span>

              <h3>Still need help?</h3>

              <p>
                Our team is ready to help with your product or service
                enquiry.
              </p>

              <button
                type="button"
                onClick={openWhatsApp}
              >
                Chat on WhatsApp
                <MessageCircle />
              </button>
            </div>
          </aside>

          {/* Questions */}
          <div className="FandQMain-questions">
            <div className="FandQMain-questions-heading">
              <div>
                <span className="FandQMain-section-label">
                  KNOW MORE
                </span>

                <h2>
                  {activeCategory === "All Questions"
                    ? "Popular Questions"
                    : activeCategory}
                </h2>
              </div>

              <span className="FandQMain-results-count">
                {filteredFAQs.length}{" "}
                {filteredFAQs.length === 1
                  ? "Question"
                  : "Questions"}
              </span>
            </div>

            {filteredFAQs.length > 0 ? (
              <div className="FandQMain-accordion">
                {filteredFAQs.map((item, index) => {
                  const isOpen = openIndex === index;

                  return (
                    <article
                      className={`FandQMain-item ${
                        isOpen ? "FandQMain-item-open" : ""
                      }`}
                      key={`${item.category}-${item.question}`}
                    >
                      <button
                        type="button"
                        className="FandQMain-question"
                        onClick={() =>
                          setOpenIndex(isOpen ? -1 : index)
                        }
                        aria-expanded={isOpen}
                      >
                        <span className="FandQMain-question-icon">
                          {getIcon(item.icon)}
                        </span>

                        <span className="FandQMain-question-text">
                          {item.question}
                          <small>{item.category}</small>
                        </span>

                        <span className="FandQMain-chevron">
                          <ChevronDown />
                        </span>
                      </button>

                      <div
                        className={`FandQMain-answer ${
                          isOpen ? "FandQMain-answer-open" : ""
                        }`}
                        aria-hidden={!isOpen}
                      >
                        <div className="FandQMain-answer-inner">
                          <span className="FandQMain-answer-check">
                            <CheckCircle2 />
                          </span>

                          <p>{item.answer}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="FandQMain-empty">
                <span>
                  <Search />
                </span>

                <h3>No matching questions found</h3>

                <p>
                  Try another keyword or choose a different category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All Questions");
                    setOpenIndex(0);
                  }}
                >
                  View all questions
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="FandQMain-cta">
          <div className="FandQMain-cta-decoration">
            <Droplets />
          </div>

          <div className="FandQMain-cta-content">
            <span className="FandQMain-cta-label">
              WE ARE HERE TO HELP
            </span>

            <h2>
              Didn't find your <span>answer?</span>
            </h2>

            <p>
              Have a question about a water purifier, commercial RO plant,
              water cooler or kitchen appliance? Contact SM ENTERPRISE.
            </p>
          </div>

          <button
            type="button"
            className="FandQMain-cta-button"
            onClick={openWhatsApp}
          >
            <MessageCircle />
            Ask Us on WhatsApp
          </button>
        </div>

        {/* Location note */}
        <div className="FandQMain-location-note">
          <MapPin />

          <p>
            Serving customers across Odisha, including Bhubaneswar, Cuttack,
            Puri, Rourkela, Sambalpur, Berhampur, Dhenkanal and Angul.
          </p>
        </div>

      </div>
    </section>
  );
};

export default FandQMain;
