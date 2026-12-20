
import React, { useEffect, useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Droplets,
  ShieldCheck,
  Headset,
} from "lucide-react";
import "./Topbar.css";

// Your email
const EMAIL = "info@smenterprises.com";
const SUBJECT = "Enquiry from SM Enterprises website";

// Scroll thresholds
const HIDE_AT = 80;
const SHOW_AT = 10;

const messages = [
  { icon: Mail, text: "Write to us", strong: EMAIL },
  { icon: Droplets, text: "Pure Water.", strong: "Healthier Tomorrow." },
  { icon: Headset, text: "Sales & Service", strong: "Click to send an enquiry" },
  { icon: ShieldCheck, text: "Trusted water purification for", strong: "homes & businesses" },
];

const Topbar = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      setHidden((prev) => {
        if (y > HIDE_AT) return true;
        if (y < SHOW_AT) return false;
        return prev;
      });
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Render scrolling messages
  const renderGroup = (key, ariaHidden) => (
    <div
      className="luxt-group"
      key={key}
      aria-hidden={ariaHidden}
    >
      {[...messages, ...messages].map((item, i) => {
        const Icon = item.icon;

        return (
          <div
            className="luxt-item"
            key={`${key}-${i}`}
          >
            <span className="luxt-item__icon">
              <Icon size={15} strokeWidth={2} />
            </span>

            <span className="luxt-item__text">
              {item.text} <strong>{item.strong}</strong>
            </span>

            <span className="luxt-diamond" />
          </div>
        );
      })}
    </div>
  );

  return (
    <div className={`luxt ${hidden ? "luxt--hidden" : ""}`}>
      <div className="luxt__clip">
        <a
          href={`mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`}
          className="luxt__link"
          aria-label={`Send us an email at ${EMAIL}`}
          tabIndex={hidden ? -1 : 0}
        >
          {/* Running text */}
          <div className="luxt__marquee">
            <div className="luxt__track">
              {renderGroup("a", false)}
              {renderGroup("b", true)}
            </div>
          </div>

          {/* Fixed email button */}
          <span className="luxt__btn">
            <span>Email Us</span>
            <ArrowUpRight size={16} strokeWidth={2.4} />
          </span>
        </a>
      </div>
    </div>
  );
};

export default Topbar;
