import React, { useEffect, useRef, useState } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  Check,
  Package,
  Building2,
  IndianRupee,
  Boxes,
  Search,
  Tag,
  ShoppingBag,
} from "lucide-react";
import "./ManageProduct.css";

const SAMPLE = [
  {
    id: 1,
    title: "Water Purifier",
    company: "Sample Co",
    price: 12000,
    discountPrice: 10500,
    quantity: 15,
    image: "",
  },
  {
    id: 2,
    title: "Kitchen Chimney",
    company: "Sample Co",
    price: 18000,
    discountPrice: 16000,
    quantity: 8,
    image: "",
  },
];

const EDIT_FIELDS = [
  { name: "title", label: "Product Title", type: "text", wide: true },
  { name: "company", label: "Company", type: "text", wide: true },
  { name: "price", label: "Price (₹)", type: "number" },
  { name: "discountPrice", label: "Discount Price (₹)", type: "number" },
  { name: "quantity", label: "Quantity", type: "number", wide: true },
];

const HEADINGS = {
  view: { title: "Product Details", icon: Eye },
  edit: { title: "Edit Product", icon: Pencil },
  delete: { title: "Delete Product", icon: AlertTriangle },
};

const money = (n) =>
  n !== "" && n !== null && n !== undefined && Number(n) > 0
    ? `₹${Number(n).toLocaleString("en-IN")}`
    : "-";

// Supports common image property names from Add Product.
const getProductImage = (product) => {
  return (
    product?.image ||
    product?.imageUrl ||
    product?.productImage ||
    product?.photo ||
    product?.product_image ||
    ""
  );
};

const ManageProducts = () => {
  const [products, setProducts] = useState(SAMPLE);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [draft, setDraft] = useState({});
  const [error, setError] = useState("");

  const dialogRef = useRef(null);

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
    setError("");
    setDraft({ ...product });
    setModal({ type, product });
  };

  const close = () => setModal(null);

  const change = (e) => {
    const { name, value } = e.target;

    setDraft((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const saveEdit = (e) => {
    e.preventDefault();

    if (Number(draft.discountPrice) > Number(draft.price)) {
      setError("Discount price cannot be higher than the original price.");
      return;
    }

    setProducts((prev) =>
      prev.map((p) =>
        p.id === draft.id
          ? {
              ...draft,
              price: Number(draft.price),
              discountPrice: Number(draft.discountPrice || 0),
              quantity: Number(draft.quantity),
            }
          : p
      )
    );

    close();
  };

  const deleteProduct = () => {
    setProducts((prev) =>
      prev.filter((p) => p.id !== modal.product.id)
    );

    close();
  };

  const filtered = products.filter((p) =>
    `${p.title} ${p.company}`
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

        <div className="mp-search-box">
          <Search size={19} />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or company..."
            aria-label="Search products"
          />
        </div>

      </div>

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
            {filtered.length} Products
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

                    <span className="mp-product-id">
                      ID: #{String(p.id).padStart(4, "0")}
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

        {/* EMPTY STATE */}
        {filtered.length === 0 && (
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
                    <span>Product ID</span>
                    <strong>#{product.id}</strong>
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

            {/* EDIT PRODUCT */}
            {modal.type === "edit" && (
              <form onSubmit={saveEdit}>

                <div className="mp-body mp-fields">

                  {EDIT_FIELDS.map((f) => (
                    <label
                      key={f.name}
                      className={f.wide ? "is-wide" : ""}
                    >

                      {f.label}

                      <input
                        name={f.name}
                        type={f.type}
                        min={f.type === "number" ? 0 : undefined}
                        step={f.type === "number" ? "any" : undefined}
                        value={draft[f.name] ?? ""}
                        onChange={change}
                        required={f.name !== "discountPrice"}
                      />

                    </label>
                  ))}

                  {error && (
                    <p className="mp-error is-wide">
                      {error}
                    </p>
                  )}

                </div>

                <footer className="mp-foot">

                  <button
                    type="button"
                    onClick={close}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="mp-primary"
                  >
                    <Check size={16} />
                    Save Changes
                  </button>

                </footer>

              </form>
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
                  >
                    <Trash2 size={15} />
                    Delete Product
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