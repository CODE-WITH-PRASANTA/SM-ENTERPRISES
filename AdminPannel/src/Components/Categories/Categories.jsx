import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import {
  Layers,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  CheckCircle2,
  Package,
  FolderOpen,
  Save,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

import "./Categories.css";

/* ================= DEFAULT CATEGORIES ================= */

const STORAGE_KEY = "sm_enterprise_categories";

const DEFAULT_CATEGORIES = [
  {
    id: "1",
    name: "Water Purifier",
    slug: "water-purifier",
    image: "",
    description: "Domestic RO, UV and UF water purifiers.",
    status: "Active",
    productCount: 3,
  },
  {
    id: "2",
    name: "Water Cooler",
    slug: "water-cooler",
    image: "",
    description: "Domestic and commercial water coolers.",
    status: "Active",
    productCount: 2,
  },
  {
    id: "3",
    name: "Commercial RO",
    slug: "commercial-ro",
    image: "",
    description: "Commercial and industrial RO systems.",
    status: "Active",
    productCount: 2,
  },
  {
    id: "4",
    name: "Chimney",
    slug: "chimney",
    image: "",
    description: "Kitchen chimneys and auto-clean chimneys.",
    status: "Active",
    productCount: 2,
  },
  {
    id: "5",
    name: "Cook Tops",
    slug: "cook-top",
    image: "",
    description: "Glass cook tops and gas burner cook tops.",
    status: "Active",
    productCount: 2,
  },
];

const EMPTY_FORM = {
  name: "",
  slug: "",
  image: "",
  description: "",
  status: "Active",
};

/* ================= HELPERS ================= */

const createSlug = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const loadCategories = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return DEFAULT_CATEGORIES;

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed)
      ? parsed
      : DEFAULT_CATEGORIES;
  } catch {
    return DEFAULT_CATEGORIES;
  }
};

const createId = () =>
  globalThis.crypto?.randomUUID?.() ||
  `category-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

/* ================= MAIN COMPONENT ================= */

export default function Categories() {
  const [categories, setCategories] =
    useState(loadCategories);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [deleteItem, setDeleteItem] = useState(null);
  const [deleteAnchor, setDeleteAnchor] = useState(null);

  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [slugEdited, setSlugEdited] = useState(false);

  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const lastTriggerRef = useRef(null);

  const modalActive = modalOpen || Boolean(deleteItem);

  /* ================= LOCAL STORAGE ================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(categories)
      );
    } catch {
      setToast("Unable to save categories in browser.");
    }
  }, [categories]);

  /* ================= TOAST ================= */

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast("");
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [toast]);

  /* ================= MODAL CONTROL ================= */

  useEffect(() => {
    if (!modalActive) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setModalOpen(false);
        setDeleteItem(null);
        setDeleteAnchor(null);
        setError("");
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);

      lastTriggerRef.current?.focus();
    };
  }, [modalActive]);

  /* ================= SEARCH AND FILTER ================= */

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    return categories.filter((category) => {
      const matchesSearch =
        category.name.toLowerCase().includes(query) ||
        category.slug.toLowerCase().includes(query);

      const matchesStatus =
        filter === "All" || category.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, filter]);

  const activeCount = categories.filter(
    (category) => category.status === "Active"
  ).length;

  const inactiveCount = categories.filter(
    (category) => category.status === "Inactive"
  ).length;

  const totalProducts = categories.reduce(
    (total, category) =>
      total + Number(category.productCount || 0),
    0
  );

  /* ================= ADD CATEGORY ================= */

  const openAdd = (event) => {
    lastTriggerRef.current = event.currentTarget;

    setEditingId(null);
    setForm({ ...EMPTY_FORM });
    setSlugEdited(false);
    setError("");
    setModalOpen(true);
  };

  /* ================= EDIT CATEGORY ================= */

  const openEdit = (category, event) => {
    lastTriggerRef.current = event.currentTarget;

    setEditingId(category.id);

    setForm({
      name: category.name,
      slug: category.slug,
      image: category.image || "",
      description: category.description || "",
      status: category.status,
    });

    setSlugEdited(true);
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setError("");
  };

  /* ================= FORM CHANGE ================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "slug") {
      setSlugEdited(true);
    }

    setForm((previous) => ({
      ...previous,

      [name]: name === "slug"
        ? createSlug(value)
        : value,

      ...(name === "name" && !slugEdited
        ? { slug: createSlug(value) }
        : {}),
    }));

    setError("");
  };

  /* ================= SAVE CATEGORY ================= */

  const handleSave = (event) => {
    event.preventDefault();

    const name = form.name.trim();
    const slug = createSlug(form.slug || name);

    if (!name || !slug) {
      setError("Category name and slug are required.");
      return;
    }

    if (slug === "all") {
      setError("'all' is reserved for the All Products filter.");
      return;
    }

    const duplicate = categories.some(
      (category) =>
        category.id !== editingId &&
        (
          category.slug === slug ||
          category.name.toLowerCase() === name.toLowerCase()
        )
    );

    if (duplicate) {
      setError("Category name or slug already exists.");
      return;
    }

    if (form.image.trim()) {
      try {
        const url = new URL(form.image.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid URL");
        }
      } catch {
        setError("Enter a valid image URL.");
        return;
      }
    }

    const existing = categories.find(
      (category) => category.id === editingId
    );

    const categoryData = {
      ...existing,
      id: editingId || createId(),
      name,
      slug,
      image: form.image.trim(),
      description: form.description.trim(),
      status: form.status,
      productCount: existing?.productCount || 0,
    };

    if (editingId) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingId
            ? categoryData
            : category
        )
      );

      setToast("Category updated successfully.");
    } else {
      setCategories((previous) => [
        ...previous,
        categoryData,
      ]);

      setToast("Category added successfully.");
    }

    closeModal();
  };

  /* ================= DELETE CATEGORY ================= */

  const openDelete = (category, event) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();

    lastTriggerRef.current = button;

    setDeleteAnchor({
      top: rect.top,
      bottom: rect.bottom,
      left: rect.left,
      right: rect.right,
    });

    setDeleteItem(category);
  };

  const closeDelete = () => {
    setDeleteItem(null);
    setDeleteAnchor(null);
  };

  const handleDelete = () => {
    if (!deleteItem) return;

    if (deleteItem.productCount > 0) {
      setToast(
        "Move linked products before deleting this category."
      );

      closeDelete();
      return;
    }

    setCategories((previous) =>
      previous.filter(
        (category) => category.id !== deleteItem.id
      )
    );

    closeDelete();
    setToast("Category deleted successfully.");
  };

  const resetFilters = () => {
    setSearch("");
    setFilter("All");
  };

  const stats = [
    {
      label: "Total Categories",
      value: categories.length,
      icon: Layers,
      color: "",
    },
    {
      label: "Active Categories",
      value: activeCount,
      icon: CheckCircle2,
      color: "cat-green",
    },
    {
      label: "Inactive Categories",
      value: inactiveCount,
      icon: FolderOpen,
      color: "cat-orange",
    },
    {
      label: "Linked Products",
      value: totalProducts,
      icon: Package,
      color: "",
    },
  ];

  /* ================= ROW ACTIONS ================= */

  const renderActions = (category) => (
    <div className="cat-actions">
      <button
        type="button"
        className="cat-edit"
        onClick={(event) => openEdit(category, event)}
        aria-label={`Edit ${category.name}`}
        title="Edit category"
      >
        <Pencil size={17} />
      </button>

      <button
        type="button"
        className="cat-delete"
        onClick={(event) => openDelete(category, event)}
        aria-label={`Delete ${category.name}`}
        title="Delete category"
      >
        <Trash2 size={17} />
      </button>
    </div>
  );

  /* ================= MAIN UI ================= */

  return (
    <section className="cat-page">

      {/* HEADER */}

      <div className="cat-header">
        <div className="cat-heading">
          <div className="cat-heading-icon">
            <Layers size={25} />
          </div>

          <div>
            <h1>Categories</h1>
            <p>Manage your product categories</p>
          </div>
        </div>

        <button
          type="button"
          className="cat-primary"
          onClick={openAdd}
        >
          <Plus size={19} />
          Add Category
        </button>
      </div>

      {/* STATISTICS */}

      <div className="cat-stats">
        {stats.map((stat) => {
          const StatIcon = stat.icon;

          return (
            <div className="cat-stat" key={stat.label}>
              <div
                className={`cat-stat-icon ${stat.color}`}
              >
                <StatIcon size={22} />
              </div>

              <div>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            </div>
          );
        })}
      </div>

      {/* CATEGORY PANEL */}

      <div className="cat-panel">

        <div className="cat-panel-header">
          <div>
            <h2>All Categories</h2>

            <p>
              {filteredCategories.length} categories found
            </p>
          </div>

          <div className="cat-filters">
            <div className="cat-search">
              <Search size={18} />

              <input
                type="search"
                placeholder="Search category..."
                aria-label="Search categories"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />
            </div>

            <select
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value)
              }
              aria-label="Filter category status"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              type="button"
              className="cat-reset"
              onClick={resetFilters}
              title="Reset filters"
              aria-label="Reset search and filters"
            >
              <RotateCcw size={17} />
            </button>
          </div>
        </div>

        {/* DESKTOP AND TABLET TABLE */}

        <div className="cat-table-wrap">
          <table className="cat-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Slug</th>
                <th>Products</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCategories.map((category) => (
                <tr key={category.id}>
                  <td>
                    <div className="cat-name-cell">
                      <CategoryImage category={category} />

                      <div>
                        <strong>{category.name}</strong>

                        <small>
                          {category.description ||
                            "No description"}
                        </small>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className="cat-slug">
                      {category.slug}
                    </span>
                  </td>

                  <td>
                    <span className="cat-product-count">
                      {category.productCount || 0}
                    </span>
                  </td>

                  <td>
                    <StatusBadge status={category.status} />
                  </td>

                  <td>
                    {renderActions(category)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CATEGORY CARDS */}

        <div className="cat-mobile-list">
          {filteredCategories.map((category) => (
            <div
              className="cat-mobile-card"
              key={category.id}
            >
              <div className="cat-mobile-top">
                <CategoryImage category={category} />

                <div className="cat-mobile-name">
                  <strong>{category.name}</strong>
                  <small>{category.slug}</small>
                </div>

                <StatusBadge status={category.status} />
              </div>

              <p>
                {category.description || "No description"}
              </p>

              <div className="cat-mobile-bottom">
                <span>
                  <Package size={16} />
                  {category.productCount || 0} Products
                </span>

                {renderActions(category)}
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}

        {filteredCategories.length === 0 && (
          <div className="cat-empty">
            <FolderOpen size={38} />

            <h3>No categories found</h3>

            <p>Try another search or add a category.</p>

            {(search || filter !== "All") && (
              <button
                type="button"
                className="cat-secondary"
                onClick={resetFilters}
              >
                <RotateCcw size={16} />
                Reset Filters
              </button>
            )}
          </div>
        )}

      </div>

      {/* ADD / EDIT MODAL */}

      {modalOpen && createPortal(
        <div
          className="cat-overlay"
          onClick={closeModal}
        >
          <div
            className="cat-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cat-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cat-modal-header">
              <div className="cat-modal-heading">
                <h2 id="cat-modal-title">
                  {editingId
                    ? "Edit Category"
                    : "Add Category"}
                </h2>

                <p>
                  {editingId
                    ? "Update category information"
                    : "Create a new product category"}
                </p>
              </div>

              <div className="cat-header-actions">

                {/* MOBILE ACTION: BUTTON BEFORE X */}

                <button
                  type="submit"
                  form="cat-category-form"
                  className="cat-primary cat-mobile-submit"
                >
                  <Save size={16} />

                  {editingId ? "Update" : "Add"}
                </button>

                <button
                  type="button"
                  className="cat-close"
                  onClick={closeModal}
                  aria-label="Close category form"
                >
                  <X size={20} />
                </button>

              </div>
            </div>

            <form
              id="cat-category-form"
              className="cat-form"
              onSubmit={handleSave}
            >
              <div className="cat-form-body">

                <div className="cat-form-grid">

                  <div className="cat-field">
                    <label htmlFor="cat-name">
                      Category Name *
                    </label>

                    <input
                      id="cat-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter category name"
                      required
                    />
                  </div>

                  <div className="cat-field">
                    <label htmlFor="cat-slug">
                      Category Slug *
                    </label>

                    <input
                      id="cat-slug"
                      name="slug"
                      value={form.slug}
                      onChange={handleChange}
                      placeholder="water-purifier"
                      required
                    />
                  </div>

                  <div className="cat-field cat-full">
                    <label htmlFor="cat-image">
                      Image URL
                    </label>

                    <input
                      id="cat-image"
                      name="image"
                      type="url"
                      value={form.image}
                      onChange={handleChange}
                      placeholder="https://example.com/image.jpg"
                    />

                    <CategoryPreview url={form.image} />
                  </div>

                  <div className="cat-field cat-full">
                    <label htmlFor="cat-description">
                      Description
                    </label>

                    <textarea
                      id="cat-description"
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Enter category description"
                      rows={3}
                    />
                  </div>

                  <div className="cat-field cat-full">
                    <label htmlFor="cat-status">
                      Status
                    </label>

                    <select
                      id="cat-status"
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option value="Active">
                        Active
                      </option>

                      <option value="Inactive">
                        Inactive
                      </option>
                    </select>
                  </div>

                </div>

                {error && (
                  <div className="cat-error" role="alert">
                    <AlertTriangle size={17} />
                    {error}
                  </div>
                )}

              </div>

              {/* DESKTOP FOOTER */}

              <div className="cat-modal-footer cat-desktop-footer">
                <button
                  type="button"
                  className="cat-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="cat-primary"
                >
                  <Save size={17} />

                  {editingId
                    ? "Update Category"
                    : "Save Category"}
                </button>
              </div>

            </form>
          </div>
        </div>,
        document.body
      )}

      {/* DELETE CONFIRMATION */}

      {deleteItem && createPortal(
        <DeleteConfirmation
          category={deleteItem}
          anchor={deleteAnchor}
          onClose={closeDelete}
          onDelete={handleDelete}
        />,
        document.body
      )}

      {/* TOAST */}

      {toast && createPortal(
        <div className="cat-toast" role="status">
          {toast}
        </div>,
        document.body
      )}

    </section>
  );
}

/* ================= CATEGORY IMAGE ================= */

function CategoryImage({ category }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [category.image]);

  return (
    <div className="cat-category-image">
      {category.image && !failed ? (
        <img
          src={category.image}
          alt={category.name}
          onError={() => setFailed(true)}
        />
      ) : (
        <Layers size={21} />
      )}
    </div>
  );
}

/* ================= IMAGE PREVIEW ================= */

function CategoryPreview({ url }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  return (
    <div className="cat-image-preview">
      {url.trim() && !failed ? (
        <img
          key={url}
          src={url.trim()}
          alt="Category preview"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="cat-preview-placeholder">
          <ImagePlus size={27} />

          <span>
            {failed
              ? "Image preview unavailable"
              : "Category image preview"}
          </span>
        </div>
      )}
    </div>
  );
}

/* ================= STATUS BADGE ================= */

function StatusBadge({ status }) {
  return (
    <span
      className={`cat-status ${
        status === "Active"
          ? "is-active"
          : "is-inactive"
      }`}
    >
      <i />
      {status}
    </span>
  );
}

/* ================= DELETE CONFIRMATION ================= */

function DeleteConfirmation({
  category,
  anchor,
  onClose,
  onDelete,
}) {
  const popupRef = useRef(null);
  const closeRef = useRef(null);

  const [position, setPosition] = useState(null);

  useLayoutEffect(() => {
    const updatePosition = () => {
      const popup = popupRef.current;

      if (!popup || !anchor) return;

      const rect = popup.getBoundingClientRect();

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const margin = 8;
      const gap = 10;

      const width = rect.width;
      const height = rect.height;

      let left = anchor.right - width;
      let top = anchor.bottom + gap;

      // Prefer opening below the clicked button.

      if (top + height > viewportHeight - margin) {
        const above = anchor.top - height - gap;

        top = above >= margin
          ? above
          : viewportHeight - height - margin;
      }

      // Keep the popup inside the visible viewport.

      left = Math.max(
        margin,
        Math.min(left, viewportWidth - width - margin)
      );

      top = Math.max(
        margin,
        Math.min(top, viewportHeight - height - margin)
      );

      setPosition({ top, left });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);

    const observer = new ResizeObserver(updatePosition);

    if (popupRef.current) {
      observer.observe(popupRef.current);
    }

    closeRef.current?.focus();

    return () => {
      window.removeEventListener("resize", updatePosition);
      observer.disconnect();
    };
  }, [anchor]);

  return (
    <div
      className="cat-overlay cat-delete-overlay"
      onClick={onClose}
    >
      <div
        ref={popupRef}
        className="cat-modal cat-confirm"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="cat-delete-title"
        aria-describedby="cat-delete-description"
        style={{
          top: position?.top ?? 0,
          left: position?.left ?? 0,
          visibility: position ? "visible" : "hidden",
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cat-modal-header">
          <div className="cat-modal-heading">
            <h2 id="cat-delete-title">
              Delete Category?
            </h2>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="cat-close"
            onClick={onClose}
            aria-label="Close delete confirmation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cat-confirm-body">
          <div className="cat-warning-icon">
            <AlertTriangle size={25} />
          </div>

          <p id="cat-delete-description">
            Are you sure you want to delete{" "}
            <strong>{category.name}</strong>?
          </p>

          {category.productCount > 0 && (
            <div className="cat-error">
              <AlertTriangle size={17} />

              <span>
                This category has {category.productCount} linked
                products. Move those products before deleting.
              </span>
            </div>
          )}
        </div>

        <div className="cat-modal-footer">
          <button
            type="button"
            className="cat-secondary"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="cat-danger"
            onClick={onDelete}
            disabled={category.productCount > 0}
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}