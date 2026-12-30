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
  UploadCloud,
  CheckCircle2,
  Package,
  FolderOpen,
  Save,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

import "./Categories.css";

/* ================= API CONFIGURATION ================= */

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const CATEGORIES_API = `${API_BASE}/api/categories`;

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const resolveImageUrl = (url = "") => {
  if (!url) return "";
  if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
  return url;
};

const normalizeCategory = (doc) => ({
  id: doc._id || doc.id,
  name: doc.name || "",
  slug: doc.slug || "",
  image: resolveImageUrl(doc.image || ""),
  description: doc.description || "",
  status: doc.status === "Inactive" ? "Inactive" : "Active",
  productCount: Number(doc.productCount || 0),
});

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
];

const EMPTY_FORM = {
  name: "",
  slug: "",
  description: "",
};

/* ================= HELPERS ================= */

const createSlug = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

/* ================= MAIN COMPONENT ================= */

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [togglingId, setTogglingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [deleteItem, setDeleteItem] = useState(null);
  const [deleteAnchor, setDeleteAnchor] = useState(null);

  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [slugEdited, setSlugEdited] = useState(false);

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [existingImage, setExistingImage] = useState("");
  const [imageRemoved, setImageRemoved] = useState(false);

  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const lastTriggerRef = useRef(null);
  const fileInputRef = useRef(null);

  const modalActive = modalOpen || Boolean(deleteItem);

  /* Clean up object URLs */
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  /* ================= FETCH CATEGORIES ================= */

  useEffect(() => {
    const controller = new AbortController();

    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await fetch(CATEGORIES_API, { signal: controller.signal });
        const json = await res.json();

        if (!res.ok || !json.success) {
          throw new Error(json.message || "Failed to load categories.");
        }

        const list = Array.isArray(json.data) ? json.data : [];
        setCategories(list.map(normalizeCategory));
      } catch (err) {
        if (err.name === "AbortError") return;
        setToast(err.message || "Unable to connect to backend server.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchCategories();
    return () => controller.abort();
  }, []);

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

  /* ================= IMAGE UPLOAD HELPERS ================= */

  const clearSelectedImage = () => {
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImageFile = (file) => {
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError("Only JPEG, PNG, WEBP, and GIF images are allowed.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Image size must be 5 MB or smaller.");
      return;
    }

    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setImageRemoved(false);
    setError("");
  };

  const handleRemoveImage = () => {
    clearSelectedImage();
    setImageRemoved(true);
  };

  /* ================= ADD CATEGORY ================= */

  const openAdd = (event) => {
    lastTriggerRef.current = event.currentTarget;

    clearSelectedImage();
    setExistingImage("");
    setImageRemoved(false);
    setEditingId(null);
    setForm({ ...EMPTY_FORM });
    setSlugEdited(false);
    setError("");
    setModalOpen(true);
  };

  /* ================= EDIT CATEGORY ================= */

  const openEdit = (category, event) => {
    lastTriggerRef.current = event.currentTarget;

    clearSelectedImage();
    setExistingImage(category.image || "");
    setImagePreview(category.image || "");
    setImageRemoved(false);
    setEditingId(category.id);

    setForm({
      name: category.name,
      slug: category.slug,
      description: category.description || "",
    });

    setSlugEdited(true);
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    clearSelectedImage();
    setModalOpen(false);
    setError("");
  };

  /* ================= FORM CHANGE ================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "slug") {
      setSlugEdited(value.trim().length > 0);
    }

    setForm((previous) => ({
      ...previous,

      [name]: name === "slug" ? createSlug(value) : value,

      ...(name === "name" && !slugEdited
        ? { slug: createSlug(value) }
        : {}),
    }));

    setError("");
  };

  const resetAutoSlug = () => {
    setSlugEdited(false);
    setForm((previous) => ({
      ...previous,
      slug: createSlug(previous.name),
    }));
    setError("");
  };

  /* ================= SAVE CATEGORY (API) ================= */

  const handleSave = async (event) => {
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

    const existing = categories.find(
      (category) => category.id === editingId
    );

    try {
      setSaving(true);
      setError("");

      const endpoint = editingId
        ? `${CATEGORIES_API}/${editingId}`
        : CATEGORIES_API;

      const formData = new FormData();
      formData.append("name", name);
      formData.append("slug", slug);
      formData.append("description", form.description.trim());
      formData.append("status", existing?.status || "Active");

      if (imageFile) {
        formData.append("image", imageFile);
      } else if (editingId && imageRemoved && existingImage) {
        formData.append("image", "");
      }

      const res = await fetch(endpoint, {
        method: editingId ? "PUT" : "POST",
        headers: getAuthHeaders(),
        body: formData,
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to save category.");
      }

      const saved = normalizeCategory(json.data);

      if (editingId) {
        setCategories((previous) =>
          previous.map((category) =>
            category.id === editingId ? saved : category
          )
        );
        setToast("Category updated successfully.");
      } else {
        setCategories((previous) => [saved, ...previous]);
        setToast("Category saved to database.");
      }

      closeModal();
    } catch (err) {
      setError(err.message || "Unable to save category.");
    } finally {
      setSaving(false);
    }
  };

  /* ================= TOGGLE PUBLISH STATUS ================= */

  const handleTogglePublish = async (category) => {
    const nextStatus = category.status === "Active" ? "Inactive" : "Active";

    try {
      setTogglingId(category.id);

      const res = await fetch(`${CATEGORIES_API}/${category.id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update status.");
      }

      const updated = normalizeCategory(json.data);
      setCategories((previous) =>
        previous.map((item) => (item.id === category.id ? updated : item))
      );

      setToast(
        updated.status === "Active"
          ? `${updated.name} published.`
          : `${updated.name} unpublished.`
      );
    } catch (err) {
      setToast(err.message || "Unable to update category status.");
    } finally {
      setTogglingId(null);
    }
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

  const handleDelete = async () => {
    if (!deleteItem) return;

    if (deleteItem.productCount > 0) {
      setToast(
        "Move linked products before deleting this category."
      );

      closeDelete();
      return;
    }

    try {
      const res = await fetch(`${CATEGORIES_API}/${deleteItem.id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete category.");
      }

      setCategories((previous) =>
        previous.filter((category) => category.id !== deleteItem.id)
      );

      closeDelete();
      setToast("Category deleted successfully.");
    } catch (err) {
      closeDelete();
      setToast(err.message || "Unable to delete category.");
    }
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
                <th>Publish</th>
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
                    <PublishToggle
                      status={category.status}
                      disabled={togglingId === category.id}
                      onToggle={() => handleTogglePublish(category)}
                    />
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

                <PublishToggle
                  status={category.status}
                  disabled={togglingId === category.id}
                  onToggle={() => handleTogglePublish(category)}
                />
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

        {/* EMPTY / LOADING STATE */}

        {loading && (
          <div className="cat-empty">
            <FolderOpen size={38} />
            <h3>Loading categories...</h3>
            <p>Fetching latest categories from database.</p>
          </div>
        )}

        {!loading && filteredCategories.length === 0 && (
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
                    <label htmlFor="cat-slug" className="cat-slug-label-row">
                      <span>Category Slug *</span>
                      <span className="cat-auto-badge">
                        {slugEdited ? "Custom" : "Auto"}
                      </span>
                    </label>

                    <div className="cat-slug-input-wrap">
                      <input
                        id="cat-slug"
                        name="slug"
                        value={form.slug}
                        onChange={handleChange}
                        placeholder="auto-generated-from-name"
                        required
                      />
                      {slugEdited && (
                        <button
                          type="button"
                          className="cat-slug-reset"
                          onClick={resetAutoSlug}
                          title="Reset to auto-generated slug"
                          aria-label="Reset to auto-generated slug"
                        >
                          <RotateCcw size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="cat-field cat-full">
                    <label htmlFor="cat-image-upload">
                      Upload Image
                    </label>

                    <input
                      ref={fileInputRef}
                      id="cat-image-upload"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="cat-file-hidden"
                      onChange={(event) =>
                        handleImageFile(event.target.files?.[0])
                      }
                    />

                    {imagePreview ? (
                      <div className="cat-upload-preview">
                        <img src={imagePreview} alt="Category preview" />
                        <div className="cat-upload-preview-actions">
                          <span className="cat-upload-file-name">
                            {imageFile?.name || "Current image"}
                          </span>
                          <div>
                            <button
                              type="button"
                              className="cat-secondary cat-upload-btn-sm"
                              onClick={() => fileInputRef.current?.click()}
                            >
                              <UploadCloud size={14} />
                              Change
                            </button>
                            <button
                              type="button"
                              className="cat-danger-ghost cat-upload-btn-sm"
                              onClick={handleRemoveImage}
                            >
                              <Trash2 size={14} />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="cat-upload-dropzone"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => {
                          event.preventDefault();
                          handleImageFile(event.dataTransfer.files?.[0]);
                        }}
                      >
                        <span className="cat-upload-icon">
                          <ImagePlus size={22} />
                        </span>
                        <strong>Click or drag &amp; drop to upload image</strong>
                        <small>JPEG, PNG, WEBP, GIF • Max 5 MB</small>
                      </button>
                    )}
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
                  disabled={saving}
                >
                  <Save size={17} />

                  {saving
                    ? "Saving..."
                    : editingId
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

/* ================= PUBLISH TOGGLE ================= */

function PublishToggle({ status, disabled, onToggle }) {
  const isPublished = status === "Active";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isPublished}
      aria-label={isPublished ? "Unpublish category" : "Publish category"}
      className={`cat-publish-toggle ${isPublished ? "is-published" : ""}`}
      disabled={disabled}
      onClick={onToggle}
    >
      <span className="cat-publish-track">
        <span className="cat-publish-thumb" />
      </span>
      <span className="cat-publish-label">
        {isPublished ? "Published" : "Hidden"}
      </span>
    </button>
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