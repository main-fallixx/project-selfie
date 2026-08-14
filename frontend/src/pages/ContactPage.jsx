// src/pages/ContactPage.jsx
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, YoutubeIcon, WhatsappIcon } from '../components/BrandIcons';
const slides = [
  {
    key: 'intro',
    kind: 'intro',
    eyebrow: 'CONNECT WITH SELFIE PETTI',
    heading: (
      <>
        One swipe.
        <br />
        <span className="gradient">One experience.</span>
      </>
    ),
    lead: 'Explore our social world, watch our events, chat with our team and discover everything Selfie Petti has to offer.',
    actions: [
      { label: '💬 Chat on WhatsApp', href: 'https://wa.me/918883861612', primary: true, external: true },
      { label: 'Browse Experiences', to: '/products', primary: false },
    ],
  },
  {
    key: 'instagram',
    num: '01 / 08',
    eyebrow: '01 / SOCIAL',
    icon: <InstagramIcon />,
    heading: <>Follow the <span className="gradient">moments.</span></>,
    lead: 'Behind the scenes, event setups, photobooth moments and the experiences we create.',
    ctaLabel: 'Open Instagram →',
    href: 'https://instagram.com/selfiepetti/',
    name: 'Instagram',
    handle: '@selfiepetti',
    openLabel: 'Visit Profile',
  },
  {
    key: 'youtube',
    num: '02 / 08',
    eyebrow: '02 / WATCH',
    icon:  <YoutubeIcon />,
    heading: <>See the <span className="gradient">experience.</span></>,
    lead: 'Watch Selfie Petti in action — booths, games, events and unforgettable moments.',
    ctaLabel: 'Watch on YouTube →',
    href: 'https://youtube.com/@selfiepetti3048',
    name: 'YouTube',
    handle: '@selfiepetti3048',
    openLabel: 'Watch Channel',
  },
  {
    key: 'facebook',
    num: '03 / 08',
    eyebrow: '03 / COMMUNITY',
    icon: 'f',
    heading: <>Join our <span className="gradient">community.</span></>,
    lead: 'Follow event updates, announcements and the latest Selfie Petti activities.',
    ctaLabel: 'Visit Facebook →',
    href: 'https://facebook.com/selfiepetti/',
    name: 'Facebook',
    handle: 'Selfie Petti',
    openLabel: 'Open Page',
  },
  {
    key: 'linkedin',
    num: '04 / 08',
    eyebrow: '04 / BUSINESS',
    icon: 'in',
    heading: <>Let's <span className="gradient">connect.</span></>,
    lead: "Connect with Muthu Subramanian and follow the professional journey behind Selfie Petti.",
    ctaLabel: 'Open LinkedIn →',
    href: 'https://linkedin.com/in/muthu-subramanian-b963a0424/',
    name: 'LinkedIn',
    handle: 'Muthu Subramanian',
    openLabel: 'Connect',
  },
  {
    key: 'whatsapp',
    num: '05 / 08',
    eyebrow: '05 / TALK TO US',
    icon: <WhatsappIcon />,
    heading: <>Let's <span className="gradient">talk.</span></>,
    lead: "Have an event coming up? Chat directly with our team and tell us what you're planning.",
    ctaLabel: '💬 Start WhatsApp Chat',
    href: 'https://wa.me/918883861612',
    name: 'WhatsApp',
    handle: '+91 88838 61612',
    openLabel: 'Chat Now',
  },
  {
    key: 'x',
    num: '06 / 08',
    eyebrow: '06 / STAY UPDATED',
    icon: '𝕏',
    heading: <>Follow the <span className="gradient">conversation.</span></>,
    lead: 'Stay connected with Selfie Petti on X for updates, ideas and event conversations.',
    ctaLabel: 'Follow on X →',
    href: 'https://x.com/selfiepetti',
    name: 'X',
    handle: '@selfiepetti',
    openLabel: 'Follow',
  },
  {
    key: 'catalogue',
    num: '07 / 08',
    eyebrow: '07 / EXPLORE OUR EXPERIENCES',
    icon: '▣',
    heading: <>Find your <span className="gradient">experience.</span></>,
    lead: 'Browse our complete product catalogue — photobooths, VR, arcade, carnival games and more.',
    ctaLabel: 'Open Product Catalogue →',
    href: 'https://drive.google.com/drive/folders/1dB8tjG_gYrztu7Y2YIOSvLtbgnla2POg',
    name: 'Catalogue',
    handle: 'Our Products & Experiences',
    openLabel: 'View Catalogue',
  },
  {
    key: 'quote',
    num: '08 / 08',
    eyebrow: '08 / GET STARTED',
    icon: '✦',
    heading: <>Ready to <span className="gradient">book?</span></>,
    lead: 'Tell us about your event and get a personalised proposal from our team.',
    ctaLabel: 'Get Your Free Quote →',
    to: '/quote',
    name: 'Get a Quote',
    handle: 'Free personalised proposal',
    openLabel: 'Start Quote',
  },
];

export default function ContactPage() {
  const containerRef = useRef(null);
  const slideRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const lockedRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = slideRefs.current.indexOf(entry.target);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { root: container, threshold: 0.6 }
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const goTo = (idx) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    slideRefs.current[clamped]?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onWheel = (e) => {
      if (window.innerWidth <= 760) return;
      e.preventDefault();
      if (lockedRef.current || Math.abs(e.deltaY) < 10) return;
      lockedRef.current = true;
      const current = Math.round(container.scrollTop / container.clientHeight);
      goTo(current + (e.deltaY > 0 ? 1 : -1));
      setTimeout(() => { lockedRef.current = false; }, 650);
    };

    const onKeyDown = (e) => {
      if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const current = Math.round(container.scrollTop / container.clientHeight);
      if (e.key === 'ArrowDown' || e.key === 'PageDown') goTo(current + 1);
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') goTo(current - 1);
      else if (e.key === 'Home') goTo(0);
      else if (e.key === 'End') goTo(slides.length - 1);
    };

    container.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      container.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const renderAction = (action) =>
    action.external || action.href ? (
      <a
        key={action.label}
        className={`connect-btn ${action.primary ? 'primary' : ''}`}
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {action.label}
      </a>
    ) : (
      <Link key={action.label} className={`connect-btn ${action.primary ? 'primary' : ''}`} to={action.to}>
        {action.label}
      </Link>
    );

  return (
    <div className="connect-page">
      <div className="connect-side-nav">
        {slides.map((s, i) => (
          <button
            key={s.key}
            type="button"
            className={`connect-dot ${activeIndex === i ? 'active' : ''}`}
            title={s.name || 'Intro'}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <div className="connect-hint">Swipe / Scroll to explore ↓</div>

      <main className="connect-slides" ref={containerRef}>
        {slides.map((slide, i) => (
          <section
            key={slide.key}
            className="connect-slide"
            ref={(el) => (slideRefs.current[i] = el)}
          >
            <div className="connect-bg">
              <div className={`connect-orb ${i % 2 === 0 ? 'one' : 'two'}`} />
              <div className="connect-grid" />
            </div>

            <div className="connect-content">
              <div className="connect-copy">
                <div className="connect-eyebrow">{slide.eyebrow}</div>
                {slide.kind === 'intro' ? (
                  <h1>{slide.heading}</h1>
                ) : (
                  <h2>{slide.heading}</h2>
                )}
                <p className="connect-lead">{slide.lead}</p>

                {slide.kind === 'intro' ? (
                  <div className="connect-actions">
                    {slide.actions.map(renderAction)}
                  </div>
                ) : (
                  <div className="connect-actions">
                    {renderAction({
                      label: slide.ctaLabel,
                      href: slide.href,
                      to: slide.to,
                      primary: true,
                    })}
                  </div>
                )}
              </div>

              <div className="connect-visual">
                {slide.kind === 'intro' ? (
                  <div className="connect-device-wrap">
                    <div className="connect-device">
                      <div className="connect-screen">
                        <img className="connect-phone-logo" src="/assets/images/Logo.png" alt="Selfie Petti" />
                        <h3>SELFIE PETTI</h3>
                        <p>Fun • Games • Memories</p>
                        <div className="connect-drag">↕ Swipe to explore</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="connect-social-card">
                    <div className="connect-social-icon">{slide.icon}</div>
                    <div>
                      <div className="connect-social-name">{slide.name}</div>
                      <div className="connect-handle">{slide.handle}</div>
                    </div>
                    <div className="connect-card-bottom">
                      <div className="connect-number">{slide.num}</div>
                      {slide.to ? (
                        <Link className="connect-open" to={slide.to}>{slide.openLabel}</Link>
                      ) : (
                        <a className="connect-open" href={slide.href} target="_blank" rel="noopener noreferrer">
                          {slide.openLabel}
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}