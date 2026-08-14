import { useEffect, useCallback } from "react";

export default function Lightbox({ photos, activeIndex, onClose, onNavigate }) {
  const photo = photos[activeIndex];

  const handleKey = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % photos.length);
      if (e.key === "ArrowLeft") onNavigate((activeIndex - 1 + photos.length) % photos.length);
    },
    [activeIndex, photos.length, onClose, onNavigate]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  if (!photo) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lightbox-close" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <button
        className="lightbox-nav lightbox-prev"
        onClick={(e) => { e.stopPropagation(); onNavigate((activeIndex - 1 + photos.length) % photos.length); }}
        aria-label="Previous photo"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" width="22" height="22">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <figure className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
        <img
          src={`/assets/images/gallery/${photo.src}.jpg`}
          alt={photo.caption}
          className="lightbox-img"
        />
        <figcaption className="lightbox-caption">
          <span className="lightbox-tag">{photo.category}</span>
          <span>{photo.caption}</span>
          <span className="lightbox-count">{activeIndex + 1} / {photos.length}</span>
        </figcaption>
      </figure>

      <button
        className="lightbox-nav lightbox-next"
        onClick={(e) => { e.stopPropagation(); onNavigate((activeIndex + 1) % photos.length); }}
        aria-label="Next photo"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" width="22" height="22">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}