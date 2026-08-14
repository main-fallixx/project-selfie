import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts } from '../data/productStore';
import { useCart } from '../context/CartContext';

export default function ProductsPage() {
  const { cartItems, addToCart, removeFromCart } = useCart();
  const filters = [
    "All",
    "Photo Booths",
    "Arcade Games",
    "Carnival Games",
  ];
  const [activeFilter, setActiveFilter] = useState("All");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(getAllProducts());
  }, []);

  const inCart = (productId) => cartItems.some((item) => item.id === productId);
  const filteredProducts =
    activeFilter === "All"
      ? products
      : products.filter(
          (product) => product.category === activeFilter
        );

  return (
    <section className="section page-intro-gap">
      <div className="container page-copy page-copy-wide">
        <span className="eyebrow">Rent a Photo Booth or Event Game</span>
        <h1>Browse our photo booth rentals and event games, add them to your quote cart, and continue to your personalised proposal.</h1>
        <p>This catalogue makes booking simple: browse mirror photo booths, AI photo booths, 360 video booths, arcade games and carnival attractions, add your favourites to a quote, then continue directly to the enquiry form with your selections already attached.</p>
      </div>

      <div className="container">
        <div className="product-filter">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="card-grid products-grid">
          {filteredProducts.map((product) => {
            const selected = inCart(product.id);
            return (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="product-card hover-rise glow-card"
                style={{ '--focal': product.focalPoint || 'center' }}
              >
                <div className="media-shell">
                  <img src={product.video} alt={product.title} loading="lazy" />
                </div>
                <div className="product-card-body">
                  <span className="pc-eyebrow">{product.category}</span>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <button
                    type="button"
                    className={`btn ${selected ? 'btn-ghost' : 'btn-primary'}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      selected ? removeFromCart(product.id) : addToCart(product);
                    }}
                  >
                    {selected ? 'Remove from quote' : 'Add to quote'}
                  </button>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}