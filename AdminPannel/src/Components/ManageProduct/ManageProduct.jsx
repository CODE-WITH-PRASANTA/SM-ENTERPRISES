import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Eye,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  Package,
  Building2,
  IndianRupee,
  Boxes,
  Search,
  Tag,
  ShoppingBag,
  Plus,
} from "lucide-react";
import "./ManageProduct.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const PRODUCTS_API = `${API_BASE}/api/products`;

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const resolveImageUrl = (url = "") => {
  if (!url) return "";
  if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
  return url;
};

const normalizeProduct = (doc) => {
  const price = Number(doc.price || 0);
  const finalPrice =
    doc.finalPrice !== undefined && doc.finalPrice !== null
      ? Number(doc.finalPrice)
      : price;
  const images = Array.isArray(doc.images)
    ? doc.images.filter(Boolean).map(resolveImageUrl)
    : [];

  return {
    id: doc._id || doc.id,
    title: doc.title || "",
    company: doc.company || "",
    category: doc.category || "",
    price,
    discountPercent: Number(doc.discountPercent || 0),
    discountPrice: finalPrice < price ? finalPrice : 0,
    finalPrice,
    quantity: Number(doc.quantity || 0),
    description: doc.description || "",
    highlights: Array.isArray(doc.highlights) ? doc.highlights : [],
    specifications: doc.specifications || {},
    images,
    image: images[0] || "",
  };
};

const HEADINGS = {
  view: { title: "Product Details", icon: Eye },
  delete: { title: "Delete Product", icon: AlertTriangle },
};

const money = (n) =>
  n !== "" && n !== null && n !== undefined && Number(n) > 0
    ? `₹${Number(n).toLocaleString("en-IN")}`
    : "-";

const shortId = (id) => String(id || "").slice(-6).toUpperCase();

// Supports image arrays and legacy single-image property names.
const getProductImage = (product) => {
  return (
    product?.image ||
    product?.images?.[0] ||
    product?.imageUrl ||
    product?.productImage ||
    product?.photo ||
    ""
  );
};

const ManageProducts = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(() => location.state?.toast || "");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);

  const dialogRef = useRef(null);

  // Clear router state so toast does not replay on refresh
  useEffect(() => {
    if (location.state?.toast) {
      setToast(location.state.toast);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Fetch live products from backend
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(PRODUCTS_API, { signal: controller.signal });
        const json = await res.json();

        if (!res.ok || !json.success) {
          throw new Error(json.message || "Failed to load products.");
        }

        const raw = Array.isArray(json.data)
          ? json.data
          : Array.isArray(json.data?.items)
          ? json.data.items
          : [];

        setProducts(raw.map(normalizeProduct));
      } catch (err) {
        if (err.name === "AbortError") return;
        setToast(err.message || "Unable to connect to backend server.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchProducts();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (modal && !dialog.open) {
      dialog.showModal();
    }

    if (!modal && dialog.open) {
      dialog.close();
    }
  }, [modal]);

  const open = (type, product) => {
    if (type === "edit") {
      navigate(`/admin/add-product/${product.id}`);
      return;
    }
    setModal({ type, product });
  };

  const close = () => setModal(null);

  const deleteProduct = async () => {
    if (!modal?.product) return;

    try {
      setDeleting(true);
      const res = await fetch(`${PRODUCTS_API}/${modal.product.id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete product.");
      }

      setProducts((prev) => prev.filter((p) => p.id !== modal.product.id));
      setToast(`"${modal.product.title}" deleted successfully.`);
      close();
    } catch (err) {
      setToast(err.message || "Unable to delete product.");
      close();
    } finally {
      setDeleting(false);
    }
  };

  const filtered = products.filter((p) =>
    `${p.title} ${p.company} ${p.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const product = modal?.product;
  const HeadIcon = modal ? HEADINGS[modal.type].icon : null;

  const discount =
    product &&
    Number(product.price) > 0 &&
    Number(product.discountPrice) > 0 &&
    Number(product.discountPrice) < Number(product.price)
      ? Math.round(
          (1 - product.discountPrice / product.price) * 100
        )
      : 0;

  return (
    <div className="mp-page">

      {/* PAGE HEADER */}
      <div className="mp-head">

        <div className="mp-heading-content">
          <div className="mp-heading-icon">
            <ShoppingBag size={23} />
          </div>

          <div>
            <h1>Manage Products</h1>
            <p>View, organize and manage your product inventory.</p>
          </div>
        </div>

        <div className="mp-head-actions">
          <div className="mp-search-box">
            <Search size={17} />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, company or category..."
              aria-label="Search products"
            />
          </div>

          <button
            type="button"
            className="mp-add-btn"
            onClick={() => navigate("/admin/add-product")}
          >
            <Plus size={17} />
            <span>Add Product</span>
          </button>
        </div>

      </div>

      {toast && (
        <div
          role="status"
          style={{
            marginBottom: 16,
            padding: "12px 16px",
            borderRadius: 12,
            background: "#eff6ff",
            border: "1px solid rgba(14, 165, 233, 0.4)",
            color: "#0b4fa8",
            fontSize: 13.5,
            fontWeight: 600,
          }}
        >
          {toast}
        </div>
      )}

      {/* PRODUCT SUMMARY */}
      <div className="mp-summary">

        <div className="mp-summary-item">
          <div className="mp-summary-icon">
            <Package size={20} />
          </div>

          <div>
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>
        </div>

        <div className="mp-summary-item">
          <div className="mp-summary-icon">
            <Boxes size={20} />
          </div>

          <div>
            <span>Total Stock</span>
            <strong>
              {products.reduce(
                (total, p) => total + Number(p.quantity || 0),
                0
              )}
            </strong>
          </div>
        </div>

        <div className="mp-summary-item">
          <div className="mp-summary-icon">
            <IndianRupee size={20} />
          </div>

          <div>
            <span>Inventory Value</span>
            <strong>
              {money(
                products.reduce(
                  (total, p) =>
                    total +
                    Number(p.price || 0) * Number(p.quantity || 0),
                  0
                )
              )}
            </strong>
          </div>
        </div>

      </div>

      {/* PRODUCT SECTION */}
      <div className="mp-section">

        <div className="mp-section-head">
          <div>
            <h2>Product Inventory</h2>
            <p>All your listed products in one place.</p>
          </div>

          <span className="mp-count">
            {filtered.length} {filtered.length === 1 ? "Product" : "Products"}
          </span>
        </div>

        {/* PRODUCT CARDS */}
        <div className="mp-product-list">

          {filtered.map((p) => {
            const hasDiscount =
              Number(p.discountPrice) > 0 &&
              Number(p.discountPrice) < Number(p.price);

            const discountPercent = hasDiscount
              ? Math.round(
                  (1 - p.discountPrice / p.price) * 100
                )
              : 0;

            const productImage = getProductImage(p);

            return (
              <article className="mp-product-card" key={p.id}>

                {/* PRODUCT IMAGE AND IDENTITY */}
                <div className="mp-product-identity">

                  <div className="mp-product-image">
                    {productImage ? (
                      <img
                        src={productImage}
                        alt={p.title}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="mp-image-placeholder">
                        <span>No Image</span>
                      </div>
                    )}
                  </div>

                  <div className="mp-product-info">

                    <span className="mp-product-label">
                      PRODUCT
                    </span>

                    <h3>{p.title}</h3>

                    <div className="mp-company">
                      <Building2 size={14} />
                      <span>{p.company}</span>
                    </div>

                    {p.category && (
                      <div className="mp-company" style={{ marginTop: 2 }}>
                        <Tag size={13} />
                        <span>{p.category}</span>
                      </div>
                    )}

                    <span className="mp-product-id">
                      ID: #{shortId(p.id)}
                    </span>

                  </div>

                </div>

                {/* ORIGINAL PRICE */}
                <div className="mp-card-detail">

                  <span className="mp-detail-label">
                    <Tag size={15} />
                    Original Price
                  </span>

                  <strong className="mp-original-price">
                    {money(p.price)}
                  </strong>

                </div>

                {/* SELLING PRICE */}
                <div className="mp-card-detail mp-discount-detail">

                  <span className="mp-detail-label">
                    <IndianRupee size={15} />
                    Selling Price
                  </span>

                  <strong className="mp-selling-price">
                    {money(hasDiscount ? p.discountPrice : p.price)}
                  </strong>

                  {hasDiscount && (
                    <span className="mp-discount-badge">
                      {discountPercent}% OFF
                    </span>
                  )}

                </div>

                {/* STOCK */}
                <div className="mp-card-detail">

                  <span className="mp-detail-label">
                    <Boxes size={15} />
                    Available Stock
                  </span>

                  <strong className="mp-stock-number">
                    {p.quantity}
                  </strong>

                  <span
                    className={`mp-stock-status ${
                      Number(p.quantity) > 0
                        ? "in-stock"
                        : "out-stock"
                    }`}
                  >
                    {Number(p.quantity) > 0
                      ? "In Stock"
                      : "Out of Stock"}
                  </span>

                </div>

                {/* ACTIONS */}
                <div className="mp-card-actions">

                  <span className="mp-action-label">
                    ACTIONS
                  </span>

                  <div className="mp-actions">

                    <button
                      type="button"
                      className="mp-view-btn"
                      onClick={() => open("view", p)}
                      aria-label={`View ${p.title}`}
                      title="View product"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      type="button"
                      className="mp-edit-btn"
                      onClick={() => open("edit", p)}
                      aria-label={`Edit ${p.title}`}
                      title="Edit product"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      className="mp-danger"
                      onClick={() => open("delete", p)}
                      aria-label={`Delete ${p.title}`}
                      title="Delete product"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* LOADING / EMPTY STATE */}
        {loading && (
          <div className="mp-empty">
            <div className="mp-empty-icon">
              <Package size={35} />
            </div>
            <h3>Loading Products...</h3>
            <p>Fetching latest products from database.</p>
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="mp-empty">

            <div className="mp-empty-icon">
              <Package size={35} />
            </div>

            <h3>No Products Found</h3>

            <p>
              {products.length === 0
                ? "There are no products available in your inventory."
                : "Try searching with a different product or company name."}
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
              >
                Clear Search
              </button>
            )}

          </div>
        )}

      </div>

      {/* POPUP */}
      <dialog
        ref={dialogRef}
        className={`mp-dialog ${modal ? `is-${modal.type}` : ""}`}
        onClose={close}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-labelledby="mp-dialog-title"
      >

        {modal && (
          <div className="mp-box">

            <header className="mp-box-head">

              <span className="mp-badge">
                <HeadIcon size={20} />
              </span>

              <h2 id="mp-dialog-title">
                {HEADINGS[modal.type].title}
              </h2>

              <button
                type="button"
                className="mp-close"
                onClick={close}
                aria-label="Close"
              >
                <X size={18} />
              </button>

            </header>

            {/* VIEW PRODUCT */}
            {modal.type === "view" && (
              <>
                <div className="mp-body">

                  <div className="mp-view-product-image">
                    {getProductImage(product) ? (
                      <img
                        src={getProductImage(product)}
                        alt={product.title}
                      />
                    ) : (
                      <div className="mp-image-placeholder">
                        <span>No Image Available</span>
                      </div>
                    )}
                  </div>

                  <h3>{product.title}</h3>

                  <p className="mp-muted">
                    {product.company}
                  </p>

                  <div className="mp-price">

                    <strong>
                      {money(
                        product.discountPrice > 0
                          ? product.discountPrice
                          : product.price
                      )}
                    </strong>

                    {discount > 0 && (
                      <>
                        <del>{money(product.price)}</del>
                        <span>{discount}% OFF</span>
                      </>
                    )}

                  </div>

                  <div className="mp-stock">
                    <span>Quantity in stock</span>
                    <strong>{product.quantity}</strong>
                  </div>

                  <div className="mp-view-info">
                    <span>Category</span>
                    <strong>{product.category || "-"}</strong>
                  </div>

                  <div className="mp-view-info">
                    <span>Product ID</span>
                    <strong>#{shortId(product.id)}</strong>
                  </div>

                </div>

                <footer className="mp-foot">

                  <button
                    type="button"
                    onClick={close}
                  >
                    Close
                  </button>

                  <button
                    type="button"
                    className="mp-primary"
                    onClick={() => open("edit", product)}
                  >
                    <Pencil size={15} />
                    Edit Product
                  </button>

                </footer>
              </>
            )}

            {/* DELETE PRODUCT */}
            {modal.type === "delete" && (
              <>
                <div className="mp-body mp-center">

                  <div className="mp-delete-icon">
                    <AlertTriangle size={32} />
                  </div>

                  <h3>
                    Delete "{product.title}"?
                  </h3>

                  <p className="mp-muted">
                    Are you sure you want to delete this product?
                    This action cannot be undone.
                  </p>

                </div>

                <footer className="mp-foot">

                  <button
                    type="button"
                    onClick={close}
                  >
                    Keep Product
                  </button>

                  <button
                    type="button"
                    className="mp-delete"
                    onClick={deleteProduct}
                    disabled={deleting}
                  >
                    <Trash2 size={15} />
                    {deleting ? "Deleting..." : "Delete Product"}
                  </button>

                </footer>
              </>
            )}

          </div>
        )}

      </dialog>

    </div>
  );
};

export default ManageProducts;