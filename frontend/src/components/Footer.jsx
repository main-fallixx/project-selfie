import { NavLink } from 'react-router-dom';

const PRODUCTS = [
  'Mirror Photo Booth',
  'Robot Photo Booth',
  '360 Video Booth',
  'Bull Rider',
  'Gel Blaster',
];

const SOCIALS = [
 {
    name: 'Instagram',
    href: 'https://instagram.com/selfiepetti',
    path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm4.75-3.75a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z',
  },
  {
    name: 'X',
    href: 'https://x.com/selfiepetti',
    path: 'M18.9 2H22l-7.6 8.7L23.3 22H16.7l-5.2-6.8L5.6 22H2.4l8.1-9.3L1.5 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.7L7.4 4H5.6l12.1 16Z',
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/selfiepetti',
    path: 'M13.5 21v-7.5H16l.4-3H13.5V8.4c0-.9.2-1.5 1.5-1.5H16.5V4.3C16.2 4.3 15.2 4.2 14 4.2c-2.4 0-4 1.5-4 4.1v2.2H7.5v3H10V21h3.5Z',
  },
   {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/muthu-subramanian-b963a0424/',
    path: 'M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM7 8.5H3V21h4V8.5Zm6.5 0H9.6V21h3.9v-6.4c0-1.7.3-3.3 2.4-3.3s2.1 1.9 2.1 3.4V21H22v-7.2c0-3.6-.8-6.4-5-6.4-2 0-3.4 1.1-3.9 2.2h-.06V8.5Z',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@selfiepetti',
    path: 'M21.6 7.6a2.8 2.8 0 0 0-2-2C17.9 5 12 5 12 5s-5.9 0-7.6.6a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.4 2.8 2.8 0 0 0 2 2C6.1 19 12 19 12 19s5.9 0 7.6-.6a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.4ZM10 15V9l5 3-5 3Z',
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-shell">
        <div className="footer-brand-block">
          <div className="footer-logo-row">
            <img src="/assets/images/Logo.png" alt="Selfie Petti - Premium Photo Booth Rental & Event Entertainment Company in Tirunelveli, Tamil Nadu" />
            <div>
              <h3>Selfie Petti</h3>
              <p>Premium photo booth rental and event entertainment company based in Tirunelveli, offering Mirror photo booths, Robot photo booths, 360 video booths and high-energy game attractions for weddings, corporate events and celebrations across Tamil Nadu.</p>
            </div>
          </div>

          {/* <div className="footer-action-row">
            <NavLink className="btn btn-primary" to="/contact">Get a Free Quote</NavLink>
            <NavLink className="btn btn-ghost footer-ghost" to="/products">Browse Photo Booths</NavLink>
          </div> */}

          {/* Social media icons */}
          <div className="footer-social-row" aria-label="Follow Selfie Petti on social media">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="footer-social-icon"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-card">
            <h4>Explore</h4>
            <ul>
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/products">Rent a Device</NavLink></li>
              <li><NavLink to="/gallery">Gallery</NavLink></li>
              <li><NavLink to="/blog">Blog</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
          </div>

          <div className="footer-card">
            <h4>Popular Photo Booths & Experiences</h4>
            <ul>
             {PRODUCTS.map((name) => (
      <li key={name}>
        <NavLink to="/products">{name}</NavLink>
      </li>
    ))}
            </ul>
          </div>

          <div className="footer-card">
            <h4>Quick Contact</h4>
            <ul>
              <li><a href="tel:+919043717464">+91 90437 17464</a></li>
              <li><a href="tel:+918883861612">+91 88838 61612</a></li>
              <li><a href="mailto:selfiepetti@gmail.com">selfiepetti@gmail.com</a></li>
              <li>Serving Tirunelveli, Thoothukudi, Kanyakumari, Nagercoil, Tenkasi, Sivakasi, Madurai and Other Cities in Tamil Nadu</li>
              <li>WhatsApp quote support available</li>
              <li>
                {/* Exact location button */}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Selfie+Petti+Tirunelveli+Tamil+Nadu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-location-btn"
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5Z" />
                  </svg>
                  Get Exact Location
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">© 2019 Selfie Petti. Premium photo booth rental and event entertainment company in Tirunelveli, Tamil Nadu.</div>
    </footer>
  );
}