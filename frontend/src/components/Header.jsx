import { useState } from "react";
import { NavLink } from "react-router-dom";

import { navItems } from "../data/siteData";
import { useCart } from "../context/CartContext";

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

export default function Header() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-shell">

        <NavLink to="/" className="brand">
          <img src="/assets/images/Logo.png" alt="Selfie Petti - Premium Photo Booth Rental & Event Entertainment in Tirunelveli, Tamil Nadu" />
        </NavLink>

        <nav className={`site-nav ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}

          <div className="mobile-buttons">

            <NavLink
              className="btn btn-ghost cart-link"
              to="/contact"
              onClick={() => setMenuOpen(false)}
              aria-label={`Quote cart, ${cartCount} items`}
            >
              <CartIcon />
              Quote Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </NavLink>

            <NavLink
              className="btn btn-primary"
              to="/contact"
              onClick={() => setMenuOpen(false)}
            >
              Get Free Quote
            </NavLink>

          </div>

        </nav>

        <div className="nav-cta">

          <NavLink
            className="btn btn-ghost cart-link cart-link-icon"
            to="/contact"
            aria-label={`Quote cart, ${cartCount} items`}
          >
            <CartIcon />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>

        
        </div>

 <button
  className={`menu-toggle ${menuOpen ? "active" : ""}`}
  onClick={() => setMenuOpen(!menuOpen)}
>
  <span></span>
  <span></span>
</button>
      </div>
    </header>
  );
}