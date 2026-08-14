// src/pages/ProductDetailPage.jsx
import { useEffect, useState } from 'react';
import { useParams, Link, NavLink } from 'react-router-dom';
import { products } from '../data/siteData';
import {
  getProductSpecs,
  getWhatsIncluded,
  getRunningTime,
  getLongDescription,
  getSuggestedProducts,
  getProductGallery,
} from '../data/productDetails';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const { cartItems, addToCart, removeFromCart } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const found = products.find((p) => p.id === productId);
    setProduct(found || null);
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) {
    return (
      <section className="section page-intro-gap">
        <div className="container page-copy">
          <h1>Product not found</h1>
          <p>This experience may have been renamed or removed from our catalogue.</p>
          <NavLink className="btn btn-primary" to="/products">Back to catalogue</NavLink>
        </div>
      </section>
    );
  }

  const selected = cartItems.some((item) => item.id === product.id);
  const specs = getProductSpecs(product.id);
  const included = getWhatsIncluded(product.category);
  const runningTime = getRunningTime();
  const [introPara, bodyPara] = getLongDescription(product);
  const suggested = getSuggestedProducts(product, 3);
  const gallery = getProductGallery(product, 4);

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in the ${product.title} for my event. Could you share more details?`
  );

  return (
    <section className="section page-intro-gap product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="pd-breadcrumb">
          <NavLink to="/">Home</NavLink>
          <span>/</span>
          <NavLink to="/products">Catalogue</NavLink>
          <span>/</span>
          <span className="pd-breadcrumb-current">{product.title}</span>
        </div>

        {/* Hero: copy + image */}
        <div className="pd-hero">
          <div className="pd-hero-copy">
            <span className="eyebrow">{product.category}</span>
            <h1 className="pd-title">
              <em>{product.title.split(' ')[0]}</em>
              <span>{product.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="pd-description">{product.description}</p>
            <div className="button-row pd-actions">
              <button
                type="button"
                className={`btn ${selected ? 'btn-ghost' : 'btn-primary'}`}
                onClick={() => (selected ? removeFromCart(product.id) : addToCart(product))}
              >
                {selected ? 'Remove from quote cart' : 'Add to quote cart'}
              </button>
              <a
                className="btn btn-secondary"
                href={`https://wa.me/919043717464?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
          <div className="pd-hero-media">
            <img src={product.video} alt={product.title} />
          </div>
        </div>

        {/* Suggested for you */}
        {suggested.length > 0 && (
          <div className="pd-suggested">
            <span className="eyebrow">Suggested for you</span>
            <h2>Pairs well with this experience</h2>
            <div className="card-grid three-up pd-suggested-grid">
              {suggested.map((item) => (
                <Link key={item.id} to={`/products/${item.id}`} className="product-card hover-rise glow-card pd-suggested-card">
                  <div className="media-shell">
                    <img src={item.video} alt={item.title} loading="lazy" />
                    <div className="product-top-row">
                      <span className="product-category">{item.category}</span>
                    </div>
                  </div>
                  <div className="product-card-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* What is X? */}
        <div className="pd-about">
          <div className="pd-about-copy">
            <span className="eyebrow">What is</span>
            <h2>{product.title}?</h2>
            <p>{introPara}</p>
            <p>{bodyPara}</p>
          </div>
          <div className="pd-about-media">
            <img src={product.video} alt={`${product.title} in use`} loading="lazy" />
          </div>
        </div>

        {/* What's included */}
        <div className="pd-included">
          <span className="eyebrow">What's included in your</span>
          <h2>{product.title} rental?</h2>
          <ul className="feature-list pd-included-list">
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Technical guide */}
        <div className="pd-tech">
          <span className="eyebrow">Good to know</span>
          <h2>Technical guide</h2>
          <div className="card-grid three-up pd-tech-grid">
            <div className="info-card pd-tech-card">
              <span className="pd-tech-tag">SPACE</span>
              <h3>Space required</h3>
              <p>{specs.space}</p>
            </div>
            <div className="info-card pd-tech-card">
              <span className="pd-tech-tag">TIME</span>
              <h3>Running time</h3>
              <p>{runningTime}</p>
            </div>
            <div className="info-card pd-tech-card">
              <span className="pd-tech-tag">NOTE</span>
              <h3>Service note</h3>
              <p>{specs.note}{specs.power ? ' Power socket required for this game.' : ''}</p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        {gallery.length > 0 && (
          <div className="pd-gallery">
            <span className="eyebrow">In action</span>
            <h2>And some pictures of it</h2>
            <div className="gallery-masonry pd-gallery-masonry">
              {gallery.map((photo) => (
                <div key={photo.src} className="gallery-tile">
                  <img src={`/assets/images/gallery/${photo.src}.jpg`} alt={photo.caption} loading="lazy" />
                  <div className="gallery-tile-overlay">
                    <span className="gallery-tile-tag">{photo.category}</span>
                    <span className="gallery-tile-caption">{photo.caption}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}