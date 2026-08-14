import { useState, useMemo } from "react";
import { blogPosts } from "../data/siteData";

const categoryTheme = {
  "Photo Booth Guide": { icon: "📸", from: "#55d6e8", to: "#2d5dcb" },
  "Product Spotlight": { icon: "✨", from: "#ff0f8a", to: "#bf32ff" },
  "Event Ideas": { icon: "🎯", from: "#27d366", to: "#55d6e8" },
};
const fallbackTheme = { icon: "📖", from: "#746e7d", to: "#211d2b" };

// Per-post icon override so same-category cards don't all look identical
const postIcon = {
  "photo-booth-complete-guide": "📸",
  "robot-photo-booth-guide": "🤖",
  "mirror-photo-booth-guide": "🪞",
  "360-video-booth-guide": "🌀",
  "digital-hammer-striker-guide": "🔨",
};

// Which cards get a wider bento tile
const wideIds = ["robot-photo-booth-guide"];

function readMinutes(readTime) {
  const n = parseInt(readTime, 10);
  return Number.isNaN(n) ? 0 : n;
}

export default function BlogPage() {
  const categories = useMemo(
    () => ["All", ...new Set(blogPosts.map((p) => p.category))],
    []
  );
  const [activeFilter, setActiveFilter] = useState("All");

  const [featured, ...restAll] = blogPosts;
  const rest = useMemo(
    () =>
      activeFilter === "All"
        ? restAll
        : restAll.filter((p) => p.category === activeFilter),
    [activeFilter, restAll]
  );

  const totalMinutes = blogPosts.reduce((sum, p) => sum + readMinutes(p.readTime), 0);
  const maxMinutes = Math.max(...blogPosts.map((p) => readMinutes(p.readTime)));
  const latestDate = blogPosts
    .map((p) => p.date)
    .sort()
    .slice(-1)[0];

  return (
    <section className="blog-page">
      <div className="blog-container blog-intro">
        <span className="blog-eyebrow">Selfie Petti Blog</span>
        <h1>
          Photo booth tips, event entertainment ideas and guest engagement
          insights from Tamil Nadu's premium photo booth company.
        </h1>
        <p>
          Explore expert advice on choosing the right photo booth for weddings
          and corporate events, ideas for brand activations, and tips to make
          your next celebration in Tirunelveli, Madurai, Thoothukudi,
          Kanyakumari, Nagercoil, Tenkasi, Sivakasi or anywhere in Tamil Nadu
          unforgettable.
        </p>

        <div className="blog-stats-strip">
          <div className="blog-stat">
            <strong>{blogPosts.length}</strong>
            <span>Guides Published</span>
          </div>
          <div className="blog-stat-divider" />
          <div className="blog-stat">
            <strong>{totalMinutes} min</strong>
            <span>Total Reading Time</span>
          </div>
          <div className="blog-stat-divider" />
          <div className="blog-stat">
            <strong>{latestDate}</strong>
            <span>Last Updated</span>
          </div>
        </div>
      </div>

      <div className="blog-container blog-filter-row">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {featured &&
        (() => {
          const theme = categoryTheme[featured.category] || fallbackTheme;
          const icon = postIcon[featured.id] || theme.icon;
          const barWidth = Math.round((readMinutes(featured.readTime) / maxMinutes) * 100);
          return (
            <div className="blog-container">
              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-feature"
                style={{ "--blog-from": theme.from, "--blog-to": theme.to }}
              >
                <div className="blog-feature-visual">
                  <span className="blog-feature-blob blog-feature-blob-a" />
                  <span className="blog-feature-blob blog-feature-blob-b" />
                  <span className="blog-feature-mesh" />
                  <span className="blog-feature-badge">{icon}</span>
                  <span className="blog-feature-pill">Featured Guide</span>
                  <span className="blog-feature-ext" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </span>
                </div>
                <div className="blog-feature-body">
                  <span className="blog-chip" style={{ "--blog-from": theme.from, "--blog-to": theme.to }}>
                    {featured.category}
                  </span>
                  <h2>{featured.title}</h2>
                  <p>{featured.excerpt}</p>
                  <div className="blog-meta">
                    <span>{featured.date}</span>
                    <span className="blog-meta-dot" />
                    <span>{featured.readTime}</span>
                  </div>
                  <div className="blog-readbar">
                    <span style={{ width: `${barWidth}%`, "--blog-from": theme.from, "--blog-to": theme.to }} />
                  </div>
                  <span className="blog-cta">
                    Read the full guide
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </span>
                </div>
              </a>
            </div>
          );
        })()}

      <div className="blog-container blog-bento">
        {rest.map((post, i) => {
          const theme = categoryTheme[post.category] || fallbackTheme;
          const icon = postIcon[post.id] || theme.icon;
          const isWide = wideIds.includes(post.id);
          const isTopRead = readMinutes(post.readTime) === maxMinutes;
          const barWidth = Math.round((readMinutes(post.readTime) / maxMinutes) * 100);

          return (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`blog-card ${isWide ? "blog-card-wide" : ""}`}
              style={{ "--blog-from": theme.from, "--blog-to": theme.to, animationDelay: `${i * 90}ms` }}
            >
              <div className="blog-card-visual">
                <span className="blog-card-icon">{icon}</span>
                <span className="blog-card-ext" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                    <path d="M7 17L17 7M17 7H8M17 7V16" />
                  </svg>
                </span>
                {isTopRead && <span className="blog-card-flag">Longest Read</span>}
              </div>
              <div className="blog-card-body">
                <span className="blog-chip" style={{ "--blog-from": theme.from, "--blog-to": theme.to }}>
                  {post.category}
                </span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-meta">
                  <span>{post.date}</span>
                  <span className="blog-meta-dot" />
                  <span>{post.readTime}</span>
                </div>
                <div className="blog-readbar blog-readbar-sm">
                  <span style={{ width: `${barWidth}%`, "--blog-from": theme.from, "--blog-to": theme.to }} />
                </div>
                <span className="blog-cta blog-cta-sm">
                  Read article
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H8M17 7V16" />
                  </svg>
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}