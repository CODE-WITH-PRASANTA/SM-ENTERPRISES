import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Trash2,
  X,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import "./ShopDrawer.css";

const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export default function ShopDrawer() {
  const {
    cart,
    wishlist,
    drawer,
    closeDrawer,
    addToCart,
    updateCartQty,
    removeFromCart,
    removeFromWishlist,
    cartCount,
    wishlistCount,
    cartTotal,
  } = useShop();

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer, closeDrawer]);

  if (!drawer) return null;

  const isCart = drawer === "cart";

  const whatsappCheckoutUrl = `https://wa.me/919668738265?text=${encodeURIComponent(
    `Hello SM ENTERPRISE, I would like to order:\n${cart
      .map((i) => `- ${i.name} x${i.qty} (${formatINR(i.price * i.qty)})`)
      .join("\n")}\nTotal: ${formatINR(cartTotal)}`
  )}`;

  return (
    <div className="sd-overlay" onClick={closeDrawer}>
      <aside
        className="sd-panel"
        role="dialog"
        aria-modal="true"
        aria-label={isCart ? "Shopping cart" : "Wishlist"}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <header className="sd-head">
          <div className="sd-head-title">
            <span className="sd-head-icon">
              {isCart ? <ShoppingCart size={18} /> : <Heart size={18} />}
            </span>
            <div>
              <h2>{isCart ? "Your Cart" : "Your Wishlist"}</h2>
              <small>
                {isCart
                  ? `${cartCount} item${cartCount !== 1 ? "s" : ""}`
                  : `${wishlistCount} saved item${wishlistCount !== 1 ? "s" : ""}`}
              </small>
            </div>
          </div>

          <button
            type="button"
            className="sd-close"
            onClick={closeDrawer}
            aria-label="Close drawer"
          >
            <X size={18} />
          </button>
        </header>

        {/* BODY */}
        <div className="sd-body">
          {isCart ? (
            cart.length === 0 ? (
              <div className="sd-empty">
                <ShoppingBag size={38} />
                <h3>Your cart is empty</h3>
                <p>Explore our purifiers, coolers, and kitchen appliances.</p>
                <Link to="/products" className="sd-btn-primary" onClick={closeDrawer}>
                  Browse Products
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div className="sd-item" key={item.id}>
                  <Link
                    to={`/product/${encodeURIComponent(item.slug)}`}
                    className="sd-item-img"
                    onClick={closeDrawer}
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <ShoppingBag size={20} />
                    )}
                  </Link>

                  <div className="sd-item-info">
                    <Link
                      to={`/product/${encodeURIComponent(item.slug)}`}
                      className="sd-item-name"
                      onClick={closeDrawer}
                    >
                      {item.name}
                    </Link>

                    <div className="sd-item-price">
                      <strong>{formatINR(item.price)}</strong>
                      {item.mrp > item.price && <del>{formatINR(item.mrp)}</del>}
                    </div>

                    <div className="sd-item-actions">
                      <div className="sd-stepper">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateCartQty(item.id, item.qty - 1)}
                        >
                          −
                        </button>
                        <strong>{item.qty}</strong>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          disabled={item.stock > 0 && item.qty >= item.stock}
                          onClick={() => updateCartQty(item.id, item.qty + 1)}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="sd-remove"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )
          ) : wishlist.length === 0 ? (
            <div className="sd-empty">
              <Heart size={38} />
              <h3>No saved items yet</h3>
              <p>Tap the heart icon on any product to save it here.</p>
              <Link to="/products" className="sd-btn-primary" onClick={closeDrawer}>
                Browse Products
              </Link>
            </div>
          ) : (
            wishlist.map((item) => (
              <div className="sd-item" key={item.id}>
                <Link
                  to={`/product/${encodeURIComponent(item.slug)}`}
                  className="sd-item-img"
                  onClick={closeDrawer}
                >
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <Heart size={20} />
                  )}
                </Link>

                <div className="sd-item-info">
                  <Link
                    to={`/product/${encodeURIComponent(item.slug)}`}
                    className="sd-item-name"
                    onClick={closeDrawer}
                  >
                    {item.name}
                  </Link>

                  <div className="sd-item-price">
                    <strong>{formatINR(item.price)}</strong>
                    {item.mrp > item.price && <del>{formatINR(item.mrp)}</del>}
                  </div>

                  <div className="sd-item-actions">
                    <button
                      type="button"
                      className="sd-move-btn"
                      onClick={() => {
                        addToCart(item, 1);
                        removeFromWishlist(item.id);
                      }}
                    >
                      <ShoppingCart size={14} />
                      <span>Move to Cart</span>
                    </button>

                    <button
                      type="button"
                      className="sd-remove"
                      onClick={() => removeFromWishlist(item.id)}
                      aria-label={`Remove ${item.name} from wishlist`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER (CART) */}
        {isCart && cart.length > 0 && (
          <footer className="sd-foot">
            <div className="sd-total-row">
              <span>Subtotal</span>
              <strong>{formatINR(cartTotal)}</strong>
            </div>
            <a
              href={whatsappCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sd-btn-primary sd-checkout-btn"
            >
              <span>Order on WhatsApp</span>
              <ArrowRight size={16} />
            </a>
          </footer>
        )}
      </aside>
    </div>
  );
}
