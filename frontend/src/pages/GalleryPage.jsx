import { useState, useMemo } from "react";
import { NavLink } from "react-router-dom";
import { galleryPhotos } from "../data/siteData";
import Lightbox from "../components/Lightbox";

export default function GalleryPage() {
  const categories = ["All", ...new Set(galleryPhotos.map((p) => p.category))];
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? galleryPhotos
        : galleryPhotos.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  return (
    <section className="section page-intro-gap">
      <div className="container page-copy page-copy-wide">
        <span className="eyebrow">Photo Booth & Event Games Gallery</span>
        <h1>Real moments from real events across Tamil Nadu.</h1>
        <p>
          Every photo here is from a Selfie Petti setup in action — mirror and 360°
          photo booths, robot booths, arcade and carnival games — at weddings,
          receptions and corporate events in Tirunelveli, Madurai and beyond.
        </p>
      </div>

      <div className="container product-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="container gallery-masonry">
        {filtered.map((photo) => {
          const globalIndex = galleryPhotos.indexOf(photo);
          return (
            <button
              key={photo.src}
              type="button"
              className="gallery-tile"
              onClick={() => setLightboxIndex(globalIndex)}
            >
              <img
                src={`/assets/images/gallery/${photo.src}.jpg`}
                alt={photo.caption}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery-tile-overlay">
                <span className="gallery-tile-tag">{photo.category}</span>
                <span className="gallery-tile-caption">{photo.caption}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="container gallery-cta-strip">
        <div>
          <span className="eyebrow">Like What You See?</span>
          <h2>Bring this energy to your event.</h2>
        </div>
        <NavLink className="btn btn-primary" to="/products">Build a Quote Cart</NavLink>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={galleryPhotos}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}