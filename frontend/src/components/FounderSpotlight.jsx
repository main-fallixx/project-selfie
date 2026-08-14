import { useRef, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function FounderSpotlight({
  name = "Muthu",
  role = "Founder & CEO, Selfie Petti",
  quote = "We started Selfie Petti with one simple belief — every celebration deserves a moment guests will talk about for years. Every booth, every game, every experience we build carries that promise.",
}) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`founder-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="founder-heading"
    >
      <div className="container founder-layout">
        <div className="founder-photo-wrap">
          <span className="founder-ring" aria-hidden="true" />
          <span className="founder-ring founder-ring-2" aria-hidden="true" />
          <div className="founder-photo-frame">
            <img
              src="/assets/images/Founder.jpg"
              alt={`${name}, ${role}`}
              className="founder-photo"
              loading="lazy"
              decoding="async"
            />
          </div>
          <span className="founder-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />
            </svg>
            Founder's Note
          </span>
        </div>

        <div className="founder-copy">
          <span className="eyebrow">Meet The Founder</span>
          <h2 id="founder-heading">A message from {name}</h2>
          <p className="founder-quote">"{quote}"</p>
          <div className="founder-signoff">
            <strong>{name}</strong>
            <span>{role}</span>
          </div>
          <NavLink className="btn btn-primary" to="/contact">
            Talk to {name}
          </NavLink>
        </div>
      </div>
    </section>
  );
}