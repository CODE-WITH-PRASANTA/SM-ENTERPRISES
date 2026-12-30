import React, { useEffect, useRef, useState } from "react";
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

// Apni categories yahan likho
const CATEGORIES = ["Water Purifier", "Kitchen Chimney", "Geyser", "Cooktop", "Other"];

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
  const [form, setForm] = useState(EMPTY);
  const [highlights, setHighlights] = useState([{ id: 0, text: "" }]);
  const [photos, setPhotos] = useState([]);
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState(null);
  const descriptionText = useRef("");
  const nextId = useRef(1);
  const photosRef = useRef(photos);

  photosRef.current = photos;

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
    const accepted = valid.slice(0, MAX_PHOTOS - photos.length);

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

  const handleSubmit = (e) => {
    e.preventDefault();

    const error =
      (!form.title.trim() || !form.company.trim()) && "Enter a title and company."
      || (!descriptionText.current.trim() && "Enter a product description.")
      || (photos.length === 0 && "Upload at least one photo.");

    if (error) {
      setMessage({ type: "error", text: error });
      return;
    }

    const product = {
      title: form.title.trim(),
      company: form.company.trim(),
      category: form.category,
      price,
      discountPercent: percent,
      finalPrice: Number(finalPrice.toFixed(2)),
      quantity: Number(form.quantity),
      description,
      highlights: highlights.map((h) => h.text.trim()).filter(Boolean),
      specifications: {
        power: form.power.trim(),
        capacity: form.capacity.trim(),
        technology: form.technology.trim(),
        warranty: form.warranty.trim(),
      },
      photos: photos.map((p) => p.file),
    };

    console.log(product); // Yahan API call karo
    setMessage({ type: "success", text: "Form is valid. Connect your API to save it." });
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
      <h1>Add Product</h1>

      <form className="ap-layout" onSubmit={handleSubmit}>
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
                  required
                >
                  <option value="">Choose a category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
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
                height: 320,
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

            {photos.length > 0 && (
              <div className="ap-photos">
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

        <div className="ap-footer">
          {message && (
            <p className={`ap-message is-${message.type}`} role="status">
              {message.text}
            </p>
          )}
          <button type="button" className="ap-btn" onClick={resetForm}>
            Clear form
          </button>
          <button type="submit" className="ap-btn ap-primary">
            Add product
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;