import React, { useEffect, useState } from "react";
import {
  Package,
  Plus,
  Search,
  ImagePlus,
  X,
  Layers,
  ChevronDown,
} from "lucide-react";

import "./Products.css";

const initialProducts = [
  {
    id: 1,
    name: "RO Water Purifier",
    category: "Purifiers",
    price: 8499,
    gst: 18,
    stock: 25,
    status: "Active",
    image: "",
  },
  {
    id: 2,
    name: "Water Pump",
    category: "Pumps",
    price: 3250,
    gst: 18,
    stock: 18,
    status: "Active",
    image: "",
  },
  {
    id: 3,
    name: "RO Filter",
    category: "Filters",
    price: 1499,
    gst: 18,
    stock: 0,
    status: "Inactive",
    image: "",
  },
];

const categories = ["Purifiers", "Pumps", "Filters", "Motors"];

const emptyForm = {
  name: "",
  category: "",
  price: "",
  gst: "18",
  stock: "",
  status: "Active",
  image: "",
};

const money = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const Products = () => {
  const [products, setProducts] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("sm-products") || "null"
      );
      return Array.isArray(saved) ? saved : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...emptyForm });
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("sm-products", JSON.stringify(products));
    } catch {
      setImageError("Browser storage is full. This change may not be saved.");
    }
  }, [products]);

  useEffect(() => {
    if (!showForm) return;

    const onKey = (event) => {
      if (event.key === "Escape") setShowForm(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showForm]);

  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();

    return (
      `${product.name} ${product.category}`.toLowerCase().includes(query) &&
      (category === "All" || product.category === category)
    );
  });

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const openForm = () => {
    setForm({ ...emptyForm });
    setImageError("");
    setShowForm(true);
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/") || file.size > 1024 * 1024) {
      setImageError("Select an image under 1 MB.");
      event.target.value = "";
      return;
    }

    setImageError("");
    const reader = new FileReader();

    reader.onload = () => {
      setForm((previous) => ({
        ...previous,
        image: String(reader.result),
      }));
    };

    reader.onerror = () => setImageError("Image could not be read.");
    reader.readAsDataURL(file);
  };

  const addProduct = (event) => {
    event.preventDefault();

    if (!form.name.trim()) return;

    const product = {
      ...form,
      id: Date.now(),
      name: form.name.trim(),
      price: Number(form.price),
      gst: Number(form.gst),
      stock: Number(form.stock),
    };

    setProducts((previous) => [product, ...previous]);
    setSearch("");
    setCategory("All");
    setShowForm(false);
  };

  const productImage = (product) => (
    <div className="smp-image">
      {product.image ? (
        <img src={product.image} alt={product.name} />
      ) : (
        <Package size={24} />
      )}
    </div>
  );

  const statusBadge = (status) => (
    <span className={`smp-status ${status.toLowerCase()}`}>
      <i />
      {status}
    </span>
  );

  return (
    <section className="smp-page">
      <div className="smp-header">
        <div>
          <h1>All Products</h1>
          <p>Manage your product inventory</p>
        </div>

        <button className="smp-primary" onClick={openForm}>
          <Plus size={19} />
          Add Product
        </button>
      </div>

      <div className="smp-panel">
        <div className="smp-toolbar">
          <div className="smp-search">
            <Search size={19} />
            <input
              aria-label="Search products"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="smp-filter">
            <Layers size={17} />
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="All">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <ChevronDown size={15} />
          </div>
        </div>

        <div className="smp-count">
          Total Products: <strong>{filteredProducts.length}</strong>
        </div>

        {/* Desktop and tablet table */}
        <div className="smp-table-wrap">
          <table className="smp-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>GST</th>
                <th>Stock</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{productImage(product)}</td>
                  <td className="smp-name">{product.name}</td>
                  <td>{product.category}</td>
                  <td className="smp-price">{money(product.price)}</td>
                  <td>{product.gst}%</td>
                  <td>{product.stock}</td>
                  <td>{statusBadge(product.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile product cards */}
        <div className="smp-mobile-list">
          {filteredProducts.map((product) => (
            <article className="smp-mobile-card" key={product.id}>
              <div className="smp-mobile-head">
                {productImage(product)}
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.category}</p>
                </div>
              </div>

              <div className="smp-mobile-details">
                <div><span>Price</span><strong>{money(product.price)}</strong></div>
                <div><span>GST</span><strong>{product.gst}%</strong></div>
                <div><span>Stock</span><strong>{product.stock}</strong></div>
                <div><span>Status</span>{statusBadge(product.status)}</div>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="smp-empty">
            <Package size={32} />
            <p>No products found.</p>
          </div>
        )}
      </div>

      {showForm && (
        <div
          className="smp-overlay"
          onClick={() => setShowForm(false)}
        >
          <div
            className="smp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="smp-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="smp-modal-head">
              <h2 id="smp-modal-title">Add Product</h2>
              <button
                className="smp-close"
                aria-label="Close"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addProduct}>
              <label className="smp-upload">
                {form.image ? (
                  <img src={form.image} alt="Product preview" />
                ) : (
                  <>
                    <ImagePlus size={27} />
                    <span>Upload product image</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                />
              </label>

              {imageError && <p className="smp-error">{imageError}</p>}

              <div className="smp-form-grid">
                <label>
                  Product Name
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter product name"
                    required
                  />
                </label>

                <label>
                  Category
                  <select
                    name="category"
                    value={form.category}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Price (₹)
                  <input
                    type="number"
                    name="price"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={updateField}
                    required
                  />
                </label>

                <label>
                  GST (%)
                  <input
                    type="number"
                    name="gst"
                    min="0"
                    max="100"
                    step="0.01"
                    value={form.gst}
                    onChange={updateField}
                    required
                  />
                </label>

                <label>
                  Stock
                  <input
                    type="number"
                    name="stock"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={updateField}
                    required
                  />
                </label>

                <label>
                  Status
                  <select
                    name="status"
                    value={form.status}
                    onChange={updateField}
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>
              </div>

              <div className="smp-actions">
                <button
                  type="button"
                  className="smp-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="smp-primary">
                  <Plus size={18} />
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;