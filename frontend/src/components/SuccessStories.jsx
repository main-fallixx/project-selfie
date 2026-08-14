import { useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { successStories } from "../data/siteData";

function StoryModal({ story, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!story) return null;
  const theme = story.theme || { from: "#ff0f8a", to: "#bf32ff" };

  const modal = (
    <div className="story-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="story-modal" onClick={(e) => e.stopPropagation()}>
        <button className="story-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div
          className="story-modal-hero"
          style={
            story.hero
              ? { backgroundImage: `url(/assets/images/success/${story.id}/hero.jpg)` }
              : { background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }
          }
        >
          {!story.hero && <span className="story-modal-icon">{story.icon}</span>}
          <div className="story-modal-hero-fade" />
          <div className="story-modal-hero-text">
            <span className="story-tag">{story.type}</span>
            <h2>{story.client}</h2>
            <span>{story.location} · {story.date}</span>
          </div>
        </div>

        <div className="story-modal-body">
          <div className="story-tag-row">
            {story.tags.map((t) => (
              <span key={t} className="story-pill">{t}</span>
            ))}
          </div>
          {story.fullStory.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );

  // Render at document.body so position:fixed is relative to the real
  // viewport, not any transformed/animated ancestor section.
  return createPortal(modal, document.body);
}

export default function SuccessStories() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStory, setActiveStory] = useState(null);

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
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const track = [...successStories, ...successStories];

  return (
    <section
      ref={sectionRef}
      className={`success-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="success-heading"
    >
      <div className="container success-head">
        <span className="eyebrow">Success Stories</span>
        <h2 id="success-heading">Real events. Real scale. Real results.</h2>
        <p className="success-subtitle">
          From business expos to 6,000-person celebrations — a look at how
          Selfie Petti shows up for events across Tamil Nadu.
        </p>
      </div>

      <div className="success-marquee">
        <div className="success-track" style={{ "--success-duration": "60s" }}>
          {track.map((story, i) => {
            const theme = story.theme || { from: "#ff0f8a", to: "#bf32ff" };
            const isDuplicate = i >= successStories.length;
            return (
              <article
                key={`${story.id}-${i}`}
                className="story-card"
                aria-hidden={isDuplicate ? "true" : undefined}
              >
                <div
                  className="story-card-visual"
                  style={
                    story.hero
                      ? { backgroundImage: `url(/assets/images/success/${story.id}/hero.jpg)` }
                      : { background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }
                  }
                >
                  {!story.hero && <span className="story-card-icon">{story.icon}</span>}
                  <span className="story-card-fade" />
                  <span className="story-card-type">{story.type}</span>
                  <div className="story-stat-badge">
                    <strong>{story.stat}</strong>
                    <span>{story.statLabel}</span>
                  </div>
                </div>

                <div className="story-card-body">
                  <h3>{story.client}</h3>
                  <span className="story-location">{story.location} · {story.date}</span>
                  <p>{story.excerpt}</p>

                  <div className="story-tag-row">
                    {story.tags.slice(0, 3).map((t) => (
                      <span key={t} className="story-pill">{t}</span>
                    ))}
                    {story.tags.length > 3 && (
                      <span className="story-pill story-pill-more">+{story.tags.length - 3}</span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="story-read-btn"
                    onClick={() => setActiveStory(story)}
                    tabIndex={isDuplicate ? -1 : 0}
                  >
                    Read Full Story
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                      <path d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeStory && <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />}
    </section>
  );
}