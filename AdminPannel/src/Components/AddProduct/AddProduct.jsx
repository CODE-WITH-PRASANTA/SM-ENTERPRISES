import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "tinymce/tinymce";
import "tinymce/models/dom";
import "tinymce/themes/silver";
import "tinymce/icons/default";
import "tinymce/plugins/lists";
import "tinymce/skins/ui/oxide/skin";
import "tinymce/skins/ui/oxide/content";
import "tinymce/skins/content/default/content";
import { Editor } from "@tinymce/tinymce-react";
import { Plus, Trash2, UploadCloud, X } from "lucide-react";
import "./AddProduct.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const PRODUCTS_API = `${API_BASE}/api/products`;
const CATEGORIES_API = `${API_BASE}/api/categories?status=Active`;

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const resolveImageUrl = (url = "") => {
  if (!url) return "";
  if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
  return url;
};

const stripHtml = (html = "") =>
  String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const EMPTY = {
  title: "",
  company: "",
  category: "",
  price: "",
  discountPercent: "",
  quantity: "",
  power: "",
  capacity: "",
  technology: "",
  warranty: "",
};

const MAX_PHOTOS = 5;
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

const AddProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState(EMPTY);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [loadingProduct, setLoadingProduct] = useState(false);
  const [saving, setSaving] = useState(false);
  const [highlights, setHighlights] = useState([{ id: 0, text: "" }]);
  const [existingPhotos, setExistingPhotos] = useState([]); // { path, url }
  const [photos, setPhotos] = useState([]); // { id, file, url }
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState(null);
  const descriptionText = useRef("");
  const nextId = useRef(1);
  const photosRef = useRef(photos);

  photosRef.current = photos;

  const totalPhotos = existingPhotos.length + photos.length;

  // Fetch published categories dynamically from backend
  useEffect(() => {
    const controller = new AbortController();

    const loadCategories = async () => {
      try {
        setCategoriesLoading(true);
        const res = await fetch(CATEGORIES_API, { signal: controller.signal });
        const json = await res.json();

        if (!res.ok || !json.success) {
          throw new Error(json.message || "Unable to load categories.");
        }

        const list = Array.isArray(json.data) ? json.data : [];
        setCategories(list);
      } catch (err) {
        if (err.name === "AbortError") return;
        setMessage({
          type: "error",
          text: err.message || "Failed to load categories from backend.",
        });
      } finally {
        if (!controller.signal.aborted) setCategoriesLoading(false);
      }
    };

    loadCategories();
    return () => controller.abort();
  }, []);

  // Fetch existing product when in Edit mode
  useEffect(() => {
    if (!isEditMode) {
      setExistingPhotos([]);
      setForm(EMPTY);
      setHighlights([{ id: nextId.current++, text: "" }]);
      setDescription("");
      descriptionText.current = "";
      return;
    }

    const controller = new AbortController();

    const loadProduct = async () => {
      try {
        setLoadingProduct(true);
        setMessage(null);

        const res = await fetch(`${PRODUCTS_API}/${id}`, {
          signal: controller.signal,
        });
        const json = await res.json();

        if (!res.ok || !json.success || !json.data) {
          throw new Error(json.message || "Product not found.");
        }

        const p = json.data;
        setForm({
          title: p.title || "",
          company: p.company || "",
          category: p.category || "",
          price: p.price ?? "",
          discountPercent: p.discountPercent ?? "",
          quantity: p.quantity ?? "",
          power: p.specifications?.power || "",
          capacity: p.specifications?.capacity || "",
          technology: p.specifications?.technology || "",
          warranty: p.specifications?.warranty || "",
        });

        setDescription(p.description || "");
        descriptionText.current = stripHtml(p.description || "");

        const loadedHighlights = Array.isArray(p.highlights) && p.highlights.length > 0
          ? p.highlights.map((text) => ({ id: nextId.current++, text }))
          : [{ id: nextId.current++, text: "" }];
        setHighlights(loadedHighlights);

        const loadedPhotos = Array.isArray(p.images)
          ? p.images.filter(Boolean).map((imgPath) => ({
              path: imgPath,
              url: resolveImageUrl(imgPath),
            }))
          : [];
        setExistingPhotos(loadedPhotos);
      } catch (err) {
        if (err.name === "AbortError") return;
        setMessage({
          type: "error",
          text: err.message || "Failed to load product details.",
        });
      } finally {
        if (!controller.signal.aborted) setLoadingProduct(false);
      }
    };

    loadProduct();
    return () => controller.abort();
  }, [id, isEditMode]);

  // Page band hone par preview memory free karo
  useEffect(
    () => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)),
    []
  );

  const price = Number(form.price) || 0;
  const percent = Math.min(Math.max(Number(form.discountPercent) || 0, 0), 100);
  const finalPrice = price - (price * percent) / 100;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage(null);
  };

  const addPhotos = (fileList) => {
    const files = Array.from(fileList);
    const valid = files.filter(
      (f) => f.type.startsWith("image/") && f.size <= MAX_SIZE
    );
    const remaining = Math.max(MAX_PHOTOS - existingPhotos.length - photos.length, 0);
    const accepted = valid.slice(0, remaining);

    setPhotos((prev) => [
      ...prev,
      ...accepted.map((file) => ({
        id: nextId.current++,
        file,
        url: URL.createObjectURL(file),
      })),
    ]);

    setMessage(
      accepted.length < files.length
        ? { type: "error", text: "Only images up to 5 MB, maximum 5 photos." }
        : null
    );
  };

  const removeExistingPhoto = (imgPath) => {
    setExistingPhotos((prev) => prev.filter((p) => p.path !== imgPath));
  };

  const removePhoto = (photo) => {
    URL.revokeObjectURL(photo.url);
    setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
  };

  const addHighlight = () =>
    setHighlights((prev) => [...prev, { id: nextId.current++, text: "" }]);

  const updateHighlight = (id, text) =>
    setHighlights((prev) => prev.map((h) => (h.id === id ? { ...h, text } : h)));

  const removeHighlight = (id) =>
    setHighlights((prev) => prev.filter((h) => h.id !== id));

  const resetForm = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setForm(EMPTY);
    setHighlights([{ id: nextId.current++, text: "" }]);
    setDescription("");
    descriptionText.current = "";
    setMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error =
      (!form.title.trim() || !form.company.trim()) && "Enter a title and company."
      || (!form.category && "Choose a category.")
      || (!descriptionText.current.trim() && "Enter a product description.")
      || (totalPhotos === 0 && "Upload at least one photo.");

    if (error) {
      setMessage({ type: "error", text: error });
      return;
    }

    const cleanHighlights = highlights.map((h) => h.text.trim()).filter(Boolean);
    const specifications = {
      power: form.power.trim(),
      capacity: form.capacity.trim(),
      technology: form.technology.trim(),
      warranty: form.warranty.trim(),
    };

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("company", form.company.trim());
    formData.append("category", form.category);
    formData.append("price", String(price));
    formData.append("discountPercent", String(percent));
    formData.append("quantity", String(Number(form.quantity) || 0));
    formData.append("description", description);
    formData.append("highlights", JSON.stringify(cleanHighlights));
    formData.append("specifications", JSON.stringify(specifications));
    if (isEditMode) {
      formData.append(
        "images",
        JSON.stringify(existingPhotos.map((p) => p.path))
      );
    }
    photos.forEach((p) => {
      formData.append("photos", p.file);
    });

    try {
      setSaving(true);
      setMessage(null);

      const endpoint = isEditMode ? `${PRODUCTS_API}/${id}` : PRODUCTS_API;

      const res = await fetch(endpoint, {
        method: isEditMode ? "PUT" : "POST",
        headers: getAuthHeaders(),
        body: formData,
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(
          json.message || (isEditMode ? "Failed to update product." : "Failed to save product.")
        );
      }

      const successToast = isEditMode
        ? `"${json.data.title}" updated successfully.`
        : `"${json.data.title}" added successfully.`;

      navigate("/admin/manage-products", { state: { toast: successToast } });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Unable to save product.",
      });
    } finally {
      setSaving(false);
    }
  };

  const field = (name, label, props) => (
    <label className="ap-field">
      <span>{label}</span>
      <input
        className="ap-input"
        name={name}
        value={form[name]}
        onChange={handleChange}
        {...props}
      />
    </label>
  );

  return (
    <div className="ap-page">
      <div className="ap-head">
        <div>
          <h1>{isEditMode ? "Edit Product" : "Add Product"}</h1>
          <p className="ap-subtitle">
            {isEditMode
              ? "Update product details, pricing, specifications, and photos."
              : "Add a new product with pricing, specifications, and photos."}
          </p>
        </div>
      </div>

      {loadingProduct ? (
        <div className="ap-card">
          <p className="ap-message">Loading product details...</p>
        </div>
      ) : (
      <form id="ap-product-form" className="ap-layout" onSubmit={handleSubmit}>
        <div className="ap-column">
          <section className="ap-card">
            <h2>Basic details</h2>
            <div className="ap-grid">
              {field("title", "Title", { required: true })}
              {field("company", "Company", { required: true })}
              <label className="ap-field ap-wide">
                <span>Category</span>
                <select
                  className="ap-input"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  disabled={categoriesLoading}
                  required
                >
                  <option value="">
                    {categoriesLoading
                      ? "Loading categories..."
                      : categories.length === 0
                      ? "No published categories found"
                      : "Choose a category"}
                  </option>
                  {categories.map((c) => (
                    <option key={c._id || c.id || c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="ap-card">
            <h2>Product description</h2>
            <Editor
              licenseKey="gpl"
              value={description}
              onEditorChange={(html, editor) => {
                setDescription(html);
                descriptionText.current = editor.getContent({ format: "text" });
              }}
              init={{
                height: 240,
                menubar: false,
                plugins: "lists",
                toolbar: "undo redo | blocks | bold italic underline | bullist numlist",
                branding: false,
              }}
            />
          </section>

          <section className="ap-card">
            <h2>Specifications</h2>
            <div className="ap-grid">
              {field("power", "Power", { placeholder: "e.g. 60 W" })}
              {field("capacity", "Capacity", { placeholder: "e.g. 10 L" })}
              {field("technology", "Technology", { placeholder: "e.g. RO + UV" })}
              {field("warranty", "Warranty", { placeholder: "e.g. 1 year" })}
            </div>
          </section>

          <section className="ap-card">
            <h2>Product highlights</h2>
            {highlights.map((h, i) => (
              <div className="ap-row" key={h.id}>
                <input
                  className="ap-input"
                  value={h.text}
                  onChange={(e) => updateHighlight(h.id, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addHighlight();
                    }
                  }}
                  placeholder={`Highlight ${i + 1}`}
                  aria-label={`Highlight ${i + 1}`}
                />
                <button
                  type="button"
                  className="ap-btn"
                  onClick={() => removeHighlight(h.id)}
                  disabled={highlights.length === 1}
                  aria-label={`Remove highlight ${i + 1}`}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
            <button type="button" className="ap-btn ap-start" onClick={addHighlight}>
              <Plus size={16} /> Add highlight
            </button>
          </section>

          <div className="ap-footer">
            {message && (
              <p className={`ap-message is-${message.type}`} role="status">
                {message.text}
              </p>
            )}
            <button type="submit" className="ap-btn ap-primary" disabled={saving}>
              {saving
                ? isEditMode
                  ? "Updating..."
                  : "Saving..."
                : isEditMode
                ? "Update Product"
                : "Save Product"}
            </button>
            {isEditMode ? (
              <button
                type="button"
                className="ap-btn"
                onClick={() => navigate("/admin/manage-products")}
                disabled={saving}
              >
                Cancel
              </button>
            ) : (
              <button type="button" className="ap-btn" onClick={resetForm} disabled={saving}>
                Clear form
              </button>
            )}
          </div>
        </div>

        <aside className="ap-column">
          <section className="ap-card">
            <h2>Photos</h2>
            <label
              className="ap-drop"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                addPhotos(e.dataTransfer.files);
              }}
            >
              <UploadCloud size={30} />
              <strong>Upload photos</strong>
              <small>Click or drag, up to 5 images (5 MB each)</small>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  addPhotos(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>

            {(existingPhotos.length > 0 || photos.length > 0) && (
              <div className="ap-photos">
                {existingPhotos.map((photo) => (
                  <figure key={photo.path}>
                    <img src={photo.url} alt="Product photo" />
                    <button
                      type="button"
                      onClick={() => removeExistingPhoto(photo.path)}
                      aria-label="Remove existing photo"
                    >
                      <X size={14} />
                    </button>
                  </figure>
                ))}
                {photos.map((photo) => (
                  <figure key={photo.id}>
                    <img src={photo.url} alt={photo.file.name} />
                    <button
                      type="button"
                      onClick={() => removePhoto(photo)}
                      aria-label={`Remove ${photo.file.name}`}
                    >
                      <X size={14} />
                    </button>
                  </figure>
                ))}
              </div>
            )}
          </section>

          <section className="ap-card">
            <h2>Price and stock</h2>
            {field("price", "Price (₹)", { type: "number", min: 0, step: "0.01", required: true })}
            {field("discountPercent", "Discount (%)", { type: "number", min: 0, max: 100, step: "0.01" })}
            <div className="ap-final">
              <span>Final price</span>
              <strong>₹{finalPrice.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>
            </div>
            {field("quantity", "Quantity", { type: "number", min: 0, step: 1, required: true })}
          </section>
        </aside>
      </form>
      )}
    </div>
  );
};

export default AddProduct;