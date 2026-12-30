import { useEffect, useRef, useState } from "react";
import "./Loader.css";

const DURATION = 2300;

const LOGO =
  "https://pub-a83a6456d1134798942ebd4e4b6d0fb5.r2.dev/assets/SM_ENTERPRISE_LOGO.png";

// Wave mask that fills the logo from the bottom
const WAVE_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 250' preserveAspectRatio='none'><path d='M0 100Q25 88 50 100T100 100T150 100T200 100V250H0Z'/></svg>"
)}")`;

export default function Loader({ onComplete }) {
  const [done, setDone] = useState(false);
  const callback = useRef(onComplete);
  callback.current = onComplete;

  useEffect(() => {
    const html = document.documentElement;
    const oldHtml = html.style.overflow;
    const oldBody = document.body.style.overflow;

    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const unlock = () => {
      html.style.overflow = oldHtml;
      document.body.style.overflow = oldBody;
    };

    const timer = setTimeout(() => {
      unlock();
      setDone(true);
      callback.current?.();
    }, DURATION);

    return () => {
      clearTimeout(timer);
      unlock();
    };
  }, []);

  if (done) return null;

  return (
    <div className="smx" role="status" aria-label="Loading SM Enterprises">
      <div className="smx-stage">
        <span className="smx-drop" />
        <span className="smx-ring" />
        <span className="smx-ring smx-ring2" />
        <span className="smx-ring smx-ring3" />

        <div className="smx-logo">
          <img src={LOGO} alt="" className="smx-ghost" />
          <img
            src={LOGO}
            alt="SM Enterprises"
            className="smx-fill"
            style={{ WebkitMaskImage: WAVE_MASK, maskImage: WAVE_MASK }}
          />
        </div>
      </div>

      <p className="smx-text">Pure water, fresh air</p>

      <svg
        className="smx-edge"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="smx-edge-back"
          d="M0 0H1440V35C1200 100 960 0 720 45S240 100 0 40Z"
        />
        <path
          className="smx-edge-front"
          d="M0 0H1440V20C1200 70 960 -5 720 28S240 70 0 22Z"
        />
      </svg>
    </div>
  );
}