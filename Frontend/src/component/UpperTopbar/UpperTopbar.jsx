
import React, { useEffect, useState } from "react";
import { Phone, Mail } from "lucide-react";
import "./UpperTopbar.css";

const TOPBAR_HIDE_AT = 80;
const TOPBAR_SHOW_AT = 10;

const PHONE_NUMBER = "9668738265";
const PHONE_DISPLAY = "+91 96687 38265";

// Custom social icons — no external icon package required
const SocialIcon = ({ type }) => {
  switch (type) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V13h2.7v8h3.3Z"
          />
        </svg>
      );

    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
        </svg>
      );

    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.2v1.6h.1c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.2 2.3 4.2 5.2v6.6h-3.4v-5.9c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3v6H9V9Z"
          />
        </svg>
      );

    case "youtube":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1C.5 9 .5 12 .5 12s0 3 .5 4.9a3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2c.5-1.9.5-4.9.5-4.9s0-3-.5-4.9ZM9.7 15.8V8.2l6.5 3.8-6.5 3.8Z"
          />
        </svg>
      );

    default:
      return null;
  }
};

const contacts = [
  {
    label: "Call us",
    text: PHONE_DISPLAY,
    href: `tel:+91${PHONE_NUMBER}`,
    icon: Phone,
    modifier: "phone",
  },
  {
    label: "Email us",
    text: "smenterprise@gmail.com",
    href: "mailto:smenterprise@gmail.com",
    icon: Mail,
    modifier: "mail",
  },
];

const socials = [
  {
    name: "Facebook",
    type: "facebook",
    href: "https://facebook.com",
  },
  {
    name: "Instagram",
    type: "instagram",
    href: "https://instagram.com",
  },
  {
    name: "LinkedIn",
    type: "linkedin",
    href: "https://linkedin.com",
  },
  {
    name: "YouTube",
    type: "youtube",
    href: "https://youtube.com",
  },
];

const UpperTopbar = () => {
  const [topbarHidden, setTopbarHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;

      setTopbarHidden((previous) => {
        if (position > TOPBAR_HIDE_AT) return true;
        if (position < TOPBAR_SHOW_AT) return false;
        return previous;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`UpperTopbar ${
        topbarHidden ? "UpperTopbar--hidden" : ""
      }`}
      aria-hidden={topbarHidden}
    >
      <div className="UpperTopbar__wrapper">
        <div className="UpperTopbar__container">

          {/* CONTACT DETAILS */}
          <ul className="UpperTopbar__contacts">
            {contacts.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.modifier}
                  className={`UpperTopbar__contact UpperTopbar__contact--${item.modifier}`}
                >
                  <a
                    href={item.href}
                    className="UpperTopbar__contact-link"
                    aria-label={`${item.label}: ${item.text}`}
                    tabIndex={topbarHidden ? -1 : 0}
                  >
                    <span className="UpperTopbar__contact-icon">
                      <Icon size={13} strokeWidth={2.2} />
                    </span>

                    <span className="UpperTopbar__contact-text">
                      {item.text}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* SOCIAL LINKS */}
          <div className="UpperTopbar__actions">
            <ul
              className="UpperTopbar__socials"
              aria-label="Social media"
            >
              {socials.map((social) => (
                <li
                  className="UpperTopbar__social"
                  key={social.name}
                >
                  <a
                    href={social.href}
                    className="UpperTopbar__social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    tabIndex={topbarHidden ? -1 : 0}
                  >
                    <SocialIcon type={social.type} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UpperTopbar;
