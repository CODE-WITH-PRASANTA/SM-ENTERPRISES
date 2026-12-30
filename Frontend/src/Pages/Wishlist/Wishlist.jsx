import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useShop } from "../../context/ShopContext";
import "./Wishlist.css";

const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export default function Wishlist() {
  const { wishlist, addToCart, removeFromWishlist } = useShop();

  return (
    <section className="wl-page">
      <div className="wl-wrap">
        <header className="wl-head">
          <div>
            <Link to="/products" className="wl-back">
              <ArrowLeft size={15} />
              <span>Continue Shopping</span>
            </Link>
            <h1>My Wishlist</h1>
            <p>Save your favorite purifiers, coolers, and kitchen appliances.</p>
          </div>
        </header>

        {wishlist.length === 0 ? (
          <div className="wl-empty">
            <span className="wl-empty-icon">
              <Heart size={32} />
            </span>
            <h2>Your wishlist is empty</h2>
            <p>Tap the heart icon on any product to save it for later.</p>
            <Link to="/products" className="wl-primary-btn">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="wl-grid">
            {wishlist.map((item) => {
              const hasDiscount = item.mrp > item.price;
              const pct = hasDiscount
                ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
                : 0;

              return (
                <article className="wl-card" key={item.id}>
                  <Link
                    to={`/product/${encodeURIComponent(item.slug)}`}
                    className="wl-img-box"
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <Heart size={28} />
                    )}
                    {hasDiscount && (
                      <span className="wl-discount">{pct}% OFF</span>
                    )}
                  </Link>

                  <div className="wl-info">
                    <Link
                      to={`/product/${encodeURIComponent(item.slug)}`}
                      className="wl-name"
                    >
                      {item.name}
                    </Link>

                    <div className="wl-price">
                      <strong>{formatINR(item.price)}</strong>
                      {hasDiscount && <del>{formatINR(item.mrp)}</del>}
                    </div>

                    <div className="wl-actions">
                      <button
                        type="button"
                        className="wl-move-btn"
                        onClick={() => {
                          addToCart(item, 1);
                          removeFromWishlist(item.id);
                        }}
                      >
                        <ShoppingCart size={15} />
                        <span>Move to Cart</span>
                      </button>

                      <button
                        type="button"
                        className="wl-remove-btn"
                        onClick={() => removeFromWishlist(item.id)}
                        aria-label={`Remove ${item.name}`}
                        title="Remove"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
