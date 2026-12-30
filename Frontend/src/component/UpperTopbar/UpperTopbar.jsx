import React, { useEffect, useState } from "react";
import { Phone, Mail } from "lucide-react";
import "./UpperTopbar.css";

const TOPBAR_HIDE_AT = 80;
const TOPBAR_SHOW_AT = 10;

const PHONE_NUMBER = "9668738265";
const PHONE_DISPLAY = "+91 96687 38265";
const EMAIL = "smenterprise@gmail.com";

const contacts = [
  { label: "Call us", text: PHONE_DISPLAY, href: `tel:+91${PHONE_NUMBER}`, icon: Phone, modifier: "phone" },
  { label: "Email us", text: EMAIL, href: `mailto:${EMAIL}`, icon: Mail, modifier: "mail" },
];

const ICONS = {
  facebook: (
    <path
      fill="currentColor"
      d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8.3v3.3h2.6V21H14v-9.2h2.6l.4-3.3h-3Z"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" />
    </g>
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.2v1.6h.1c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.2 2.3 4.2 5.2v6.6h-3.4v-5.9c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3v6H9V9Z"
    />
  ),
  youtube: (
    <path
      fill="currentColor"
      d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z"
    />
  ),
};

const socials = [
  { name: "Facebook", type: "facebook", href: "https://facebook.com" },
  { name: "Instagram", type: "instagram", href: "https://instagram.com" },
  { name: "LinkedIn", type: "linkedin", href: "https://linkedin.com" },
  { name: "YouTube", type: "youtube", href: "https://youtube.com" },
];

const UpperTopbar = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      setHidden((previous) => {
        if (position > TOPBAR_HIDE_AT) return true;
        if (position < TOPBAR_SHOW_AT) return false;
        return previous;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`UpperTopbar ${hidden ? "UpperTopbar--hidden" : ""}`}
      aria-hidden={hidden}
    >
      <div className="UpperTopbar__wrapper">
        <div className="UpperTopbar__container">
          <ul className="UpperTopbar__contacts">
            {contacts.map(({ label, text, href, icon: Icon, modifier }) => (
              <li key={modifier} className="UpperTopbar__contact">
                <a
                  href={href}
                  className="UpperTopbar__contact-link"
                  aria-label={`${label}: ${text}`}
                  tabIndex={hidden ? -1 : 0}
                >
                  <span className="UpperTopbar__contact-icon">
                    <Icon size={13} strokeWidth={2.2} />
                  </span>
                  <span>{text}</span>
                </a>
              </li>
            ))}
          </ul>

          <ul className="UpperTopbar__socials" aria-label="Social media">
            {socials.map(({ name, type, href }) => (
              <li key={type}>
                <a
                  href={href}
                  className={`UpperTopbar__social-link UpperTopbar__social-link--${type}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  tabIndex={hidden ? -1 : 0}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {ICONS[type]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UpperTopbar;