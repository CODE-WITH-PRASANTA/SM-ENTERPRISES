import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useAuth } from "../../context/AuthContext";
import { openRazorpayCheckout } from "../../utils/razorpay";
import "./Cart.css";

const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export default function Cart() {
  const navigate = useNavigate();
  const { user, isAuthenticated, authFetch } = useAuth();
  const {
    cart,
    cartCount,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useShop();

  const [addresses, setAddresses] = useState([]);
  const [loadingAddr, setLoadingAddr] = useState(false);
  const [selectedAddrId, setSelectedAddrId] = useState("");
  const [addrModalOpen, setAddrModalOpen] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      setAddresses([]);
      setSelectedAddrId("");
      return;
    }

    const loadAddresses = async () => {
      try {
        setLoadingAddr(true);
        const json = await authFetch("/api/addresses");
        const list = Array.isArray(json.data) ? json.data : [];
        setAddresses(list);
        if (list.length > 0) {
          const def = list.find((a) => a.isDefault) || list[0];
          setSelectedAddrId(def._id);
        }
      } catch (err) {
        console.error("Failed to fetch addresses:", err);
      } finally {
        setLoadingAddr(false);
      }
    };

    loadAddresses();
  }, [isAuthenticated, authFetch]);

  const selectedAddress = addresses.find((a) => a._id === selectedAddrId) || null;

  const totalMrp = cart.reduce(
    (sum, item) => sum + Number(item.mrp || item.price || 0) * Number(item.qty || 0),
    0
  );
  const totalSavings = Math.max(totalMrp - cartTotal, 0);

  const handleProceedCheckout = async () => {
    setError("");

    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: "/cart",
          message: "Please login or create an account to proceed to checkout.",
        },
      });
      return;
    }

    if (!selectedAddress) {
      setError("Please select a delivery location on the left before proceeding to checkout.");
      return;
    }

    const fullAddress = `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.pincode}`;

    try {
      setPlacing(true);
      const createRes = await authFetch("/api/payment/create-order", {
        method: "POST",
        body: JSON.stringify({
          customer: selectedAddress.fullName || user.name,
          phone: selectedAddress.phone || user.phone,
          address: fullAddress,
          items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            image: item.image || "",
            quantity: item.qty,
            price: item.price,
          })),
        }),
      });

      const { keyId, razorpayOrderId, amount, currency } = createRes.data;

      await openRazorpayCheckout({
        keyId,
        razorpayOrderId,
        amount,
        currency,
        name: "SM ENTERPRISE",
        description: `Order payment (${cartCount} item${cartCount !== 1 ? "s" : ""})`,
        prefill: {
          name: selectedAddress.fullName || user.name,
          email: user.email || "",
          contact: selectedAddress.phone || user.phone || "",
        },
        onSuccess: async (response) => {
          try {
            await authFetch("/api/payment/verify", {
              method: "POST",
              body: JSON.stringify(response),
            });
            clearCart();
            navigate("/account?tab=orders", {
              state: { msg: "Payment successful! Your order has been confirmed." },
            });
          } catch (err) {
            setError(err.message || "Payment verification failed.");
          } finally {
            setPlacing(false);
          }
        },
        onFailed: async () => {
          try {
            await authFetch("/api/payment/failed", {
              method: "POST",
              body: JSON.stringify({ razorpay_order_id: razorpayOrderId }),
            });
          } catch {
            /* ignore */
          }
          clearCart();
          setPlacing(false);
          navigate("/account?tab=orders", {
            state: { msg: "Payment failed. You can retry payment from My Orders." },
          });
        },
        onDismiss: async () => {
          try {
            await authFetch("/api/payment/failed", {
              method: "POST",
              body: JSON.stringify({ razorpay_order_id: razorpayOrderId }),
            });
          } catch {
            /* ignore */
          }
          clearCart();
          setPlacing(false);
          navigate("/account?tab=orders", {
            state: { msg: "Payment was not completed. Click Pay Now to finish your order." },
          });
        },
      });
    } catch (err) {
      setError(err.message || "Unable to initiate Razorpay payment.");
      setPlacing(false);
    }
  };

  return (
    <section className="ct-page">
      <div className="ct-wrap">
        <header className="ct-head">
          <div>
            <Link to="/products" className="ct-back">
              <ArrowLeft size={15} />
              <span>Continue Shopping</span>
            </Link>
            <h1>Shopping Cart</h1>
            <p>Select your delivery location and review items before checkout.</p>
          </div>

          {cart.length > 0 && (
            <button type="button" className="ct-clear-btn" onClick={clearCart}>
              <Trash2 size={14} />
              <span>Clear Cart</span>
            </button>
          )}
        </header>

        {cart.length === 0 ? (
          <div className="ct-empty">
            <span className="ct-empty-icon">
              <ShoppingCart size={32} />
            </span>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven&apos;t added any products yet.</p>
            <Link to="/products" className="ct-primary-btn">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="ct-layout">
            {/* LEFT COLUMN: DELIVERY LOCATION + CART ITEMS */}
            <div className="ct-left-col">
              {/* DELIVERY LOCATION SELECTOR */}
              <div className="ct-addr-card">
                <div className="ct-addr-head">
                  <div className="ct-addr-title">
                    <MapPin size={17} />
                    <h2>Delivery Location</h2>
                  </div>

                  {isAuthenticated && addresses.length > 0 && (
                    <button
                      type="button"
                      className="ct-add-addr-link"
                      onClick={() => setAddrModalOpen(true)}
                    >
                      <span>Change Address</span>
                    </button>
                  )}
                  {isAuthenticated && addresses.length === 0 && (
                    <Link to="/account?tab=address" className="ct-add-addr-link">
                      <Plus size={14} />
                      <span>Add Address</span>
                    </Link>
                  )}
                </div>

                {!isAuthenticated ? (
                  <div className="ct-addr-empty">
                    <p>Login to select a saved delivery location and checkout.</p>
                    <Link
                      to="/login"
                      state={{
                        from: "/cart",
                        message: "Please login to select a delivery location.",
                      }}
                      className="ct-addr-cta"
                    >
                      Login / Create Account
                    </Link>
                  </div>
                ) : loadingAddr ? (
                  <p className="ct-addr-muted">Loading saved addresses...</p>
                ) : addresses.length === 0 ? (
                  <div className="ct-addr-empty">
                    <p>No saved delivery address found. Add one to proceed to checkout.</p>
                    <Link to="/account?tab=address" className="ct-addr-cta">
                      <Plus size={14} />
                      <span>Add Delivery Address</span>
                    </Link>
                  </div>
                ) : selectedAddress ? (
                  <div className="ct-addr-selected-row">
                    <div className="ct-addr-selected-info">
                      <div className="ct-addr-selected-head">
                        <span className="ct-addr-label">{selectedAddress.label}</span>
                        <strong>{selectedAddress.fullName}</strong>
                        <span className="ct-addr-phone">• {selectedAddress.phone}</span>
                      </div>
                      <small>
                        {selectedAddress.street}, {selectedAddress.city},{" "}
                        {selectedAddress.state} - {selectedAddress.pincode}
                      </small>
                    </div>
                    <span className="ct-addr-selected-icon" title="Selected location">
                      <CheckCircle2 size={20} />
                    </span>
                  </div>
                ) : (
                  <div className="ct-addr-empty">
                    <p>Please choose a delivery address for this order.</p>
                    <button
                      type="button"
                      className="ct-addr-cta"
                      onClick={() => setAddrModalOpen(true)}
                    >
                      Select Address
                    </button>
                  </div>
                )}
              </div>

              {/* ITEMS LIST */}
              <div className="ct-list">
                {cart.map((item) => (
                  <article className="ct-item" key={item.id}>
                    <Link
                      to={`/product/${encodeURIComponent(item.slug)}`}
                      className="ct-item-img"
                    >
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <ShoppingBag size={24} />
                      )}
                    </Link>

                    <div className="ct-item-body">
                      <div className="ct-item-meta">
                        <Link
                          to={`/product/${encodeURIComponent(item.slug)}`}
                          className="ct-item-name"
                        >
                          {item.name}
                        </Link>

                        <div className="ct-item-price">
                          <strong>{formatINR(item.price)}</strong>
                          {item.mrp > item.price && <del>{formatINR(item.mrp)}</del>}
                        </div>
                      </div>

                      <div className="ct-item-controls">
                        <div className="ct-stepper">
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

                        <div className="ct-line-total">
                          <span>Total:</span>
                          <strong>{formatINR(item.price * item.qty)}</strong>
                        </div>

                        <button
                          type="button"
                          className="ct-remove-btn"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY */}
            <aside className="ct-summary">
              <h2>Order Summary</h2>

              <div className="ct-row">
                <span>Items ({cartCount})</span>
                <strong>{formatINR(totalMrp)}</strong>
              </div>

              {totalSavings > 0 && (
                <div className="ct-row is-green">
                  <span>Discount Savings</span>
                  <strong>−{formatINR(totalSavings)}</strong>
                </div>
              )}

              <div className="ct-row">
                <span>Delivery</span>
                <strong className="ct-free">Free</strong>
              </div>

              <div className="ct-divider" />

              <div className="ct-row ct-grand">
                <span>Total Amount</span>
                <strong>{formatINR(cartTotal)}</strong>
              </div>

              {selectedAddress && (
                <div className="ct-selected-summary">
                  <MapPin size={14} />
                  <span>
                    Delivering to: <strong>{selectedAddress.label}</strong> ({selectedAddress.city} - {selectedAddress.pincode})
                  </span>
                </div>
              )}

              {error && (
                <div className="ct-co-error" role="alert">
                  <AlertCircle size={15} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="button"
                className="ct-primary-btn ct-checkout-btn"
                onClick={handleProceedCheckout}
                disabled={placing}
              >
                <span>
                  {placing ? "Placing Order..." : "Proceed to Checkout"}
                </span>
                {!placing && <ArrowRight size={16} />}
              </button>

              <div className="ct-trust">
                <ShieldCheck size={16} />
                <span>Genuine products with doorstep installation support</span>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* CHANGE ADDRESS MODAL */}
      {addrModalOpen && (
        <div
          className="ct-modal-overlay"
          onClick={() => setAddrModalOpen(false)}
        >
          <div
            className="ct-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Select delivery address"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ct-modal-head">
              <div>
                <h3>Select Delivery Address</h3>
                <small>Choose where you want your order delivered.</small>
              </div>
              <button
                type="button"
                className="ct-modal-close"
                onClick={() => setAddrModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="ct-modal-body">
              {addresses.map((addr) => {
                const active = selectedAddrId === addr._id;
                return (
                  <button
                    type="button"
                    key={addr._id}
                    className={`ct-addr-option ct-modal-option ${
                      active ? "is-selected" : ""
                    }`}
                    onClick={() => {
                      setSelectedAddrId(addr._id);
                      setError("");
                      setAddrModalOpen(false);
                    }}
                  >
                    <div className="ct-addr-opt-top">
                      <span className="ct-addr-label">{addr.label}</span>
                      {active && (
                        <span className="ct-addr-selected-icon">
                          <CheckCircle2 size={18} />
                        </span>
                      )}
                    </div>
                    <strong>{addr.fullName}</strong>
                    <small>
                      {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                    </small>
                    <small className="ct-addr-phone">Phone: {addr.phone}</small>
                  </button>
                );
              })}
            </div>

            <div className="ct-modal-foot">
              <Link
                to="/account?tab=address"
                className="ct-add-addr-link"
                onClick={() => setAddrModalOpen(false)}
              >
                <Plus size={14} />
                <span>Add New Address</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
