import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "tinymce/tinymce";
import "tinymce/models/dom";
import "tinymce/themes/silver";
import "tinymce/icons/default";
import "tinymce/plugins/lists";
import "tinymce/plugins/link";
import "tinymce/plugins/table";
import "tinymce/plugins/code";
import "tinymce/skins/ui/oxide/skin";
import "tinymce/skins/ui/oxide/content";
import "tinymce/skins/content/default/content";
import { Editor } from "@tinymce/tinymce-react";
import "./AddServiceArea.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const SERVICE_AREAS_API = `${API_BASE}/api/service-areas`;
const STATES_API = `${API_BASE}/api/locations/states`;
const DISTRICTS_API = `${API_BASE}/api/locations/districts`;

const INPUTS = [
  { name: "address", label: "Locality address", placeholder: "House no, street, locality", full: true },
  { name: "location", label: "Location", placeholder: "Area name or Google Maps link" },
  { name: "inletTds", label: "Inlet TDS (ppm)", placeholder: "e.g. 450", type: "number" },
  { name: "response", label: "Response", placeholder: "e.g. Within 24 hours" },
  { name: "technician", label: "Technician", placeholder: "Technician name" },
];

const EDITORS = [
  { name: "description", label: "Description" },
  { name: "availableService", label: "Available service" },
];

const EDITOR_CONFIG = {
  height: 240,
  menubar: false,
  branding: false,
  plugins: "lists link table code",
  toolbar:
    "undo redo | blocks | bold italic underline | bullist numlist | alignleft aligncenter alignright | link table | code",
  content_style: "body { font-family: Arial, sans-serif; font-size: 14px; color: #24394c; }",
};

const EMPTY = {
  state: "",
  district: "",
  address: "",
  location: "",
  inletTds: "",
  response: "",
  technician: "",
  description: "",
  availableService: "",
};

const hasText = (html = "") => String(html).replace(/<[^>]*>|&nbsp;/g, "").trim() !== "";

export default function AddServiceArea() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState(EMPTY);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [statesLoading, setStatesLoading] = useState(true);
  const [districtsLoading, setDistrictsLoading] = useState(false);
  const [loadingArea, setLoadingArea] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // Fetch all states from backend API
  useEffect(() => {
    const controller = new AbortController();

    const loadStates = async () => {
      try {
        setStatesLoading(true);
        const res = await fetch(STATES_API, { signal: controller.signal });
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.message || "Failed to load states.");
        }
        setStates(Array.isArray(json.data) ? json.data : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        setMessage({
          type: "error",
          text: err.message || "Unable to fetch states from API.",
        });
      } finally {
        if (!controller.signal.aborted) setStatesLoading(false);
      }
    };

    loadStates();
    return () => controller.abort();
  }, []);

  // Fetch districts dynamically whenever selected state changes
  useEffect(() => {
    if (!form.state) {
      setDistricts([]);
      return;
    }

    const controller = new AbortController();

    const loadDistricts = async () => {
      try {
        setDistrictsLoading(true);
        const res = await fetch(
          `${DISTRICTS_API}?state=${encodeURIComponent(form.state)}`,
          { signal: controller.signal }
        );
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.message || "Failed to load districts.");
        }
        setDistricts(Array.isArray(json.data) ? json.data : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        setDistricts([]);
      } finally {
        if (!controller.signal.aborted) setDistrictsLoading(false);
      }
    };

    loadDistricts();
    return () => controller.abort();
  }, [form.state]);

  // Fetch existing service area when in Edit mode
  useEffect(() => {
    if (!isEditMode) {
      setForm(EMPTY);
      return;
    }

    const controller = new AbortController();

    const loadArea = async () => {
      try {
        setLoadingArea(true);
        setMessage({ type: "", text: "" });

        const res = await fetch(`${SERVICE_AREAS_API}/${id}`, {
          signal: controller.signal,
        });
        const json = await res.json();

        if (!res.ok || !json.success || !json.data) {
          throw new Error(json.message || "Service area not found.");
        }

        const a = json.data;
        setForm({
          state: a.state || "",
          district: a.district || "",
          address: a.address || "",
          location: a.location || "",
          inletTds: String(a.inletTds ?? ""),
          response: a.response || "",
          technician: a.technician || "",
          description: a.description || "",
          availableService: a.availableService || "",
        });
      } catch (err) {
        if (err.name === "AbortError") return;
        setMessage({
          type: "error",
          text: err.message || "Unable to load service area.",
        });
      } finally {
        if (!controller.signal.aborted) setLoadingArea(false);
      }
    };

    loadArea();
    return () => controller.abort();
  }, [id, isEditMode]);

  const update = (name, value) => {
    setForm((f) => ({ ...f, [name]: value, ...(name === "state" && { district: "" }) }));
    setMessage({ type: "", text: "" });
  };

  const handleChange = (e) => update(e.target.name, e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.state || !form.district) {
      setMessage({ type: "error", text: "Please select a state and district." });
      return;
    }

    const blank = INPUTS.some((i) => !String(form[i.name] || "").trim());
    if (blank || EDITORS.some((i) => !hasText(form[i.name]))) {
      setMessage({ type: "error", text: "Please fill in all the fields." });
      return;
    }

    try {
      setSaving(true);
      setMessage({ type: "", text: "" });

      const endpoint = isEditMode
        ? `${SERVICE_AREAS_API}/${id}`
        : SERVICE_AREAS_API;

      const res = await fetch(endpoint, {
        method: isEditMode ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          inletTds: String(form.inletTds).trim(),
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to save service area.");
      }

      navigate("/admin/service-area/manage", {
        state: {
          toast: isEditMode
            ? `"${json.data.location}" updated successfully.`
            : `"${json.data.location}" saved successfully.`,
        },
      });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Unable to save service area.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (isEditMode) {
      navigate("/admin/service-area/manage");
      return;
    }
    setForm(EMPTY);
    setMessage({ type: "", text: "" });
  };

  return (
    <div className="asa-page">
      <header className="asa-header">
        <h1>{isEditMode ? "Edit service area" : "Add service area"}</h1>
        <p>
          {isEditMode
            ? "Update the location, water quality and services for this area."
            : "Enter the location, water quality and services for this area."}
        </p>
      </header>

      {loadingArea ? (
        <div className="asa-panel">Loading service area details...</div>
      ) : (
        <form className="asa-form" onSubmit={handleSubmit}>
          <section className="asa-panel">
            <h2>Area details</h2>
            <div className="asa-form-grid">
              <label className="asa-field">
                <span>State <b>*</b></span>
                <select
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  disabled={statesLoading}
                  required
                >
                  <option value="">
                    {statesLoading ? "Loading states..." : "Choose state"}
                  </option>
                  {states.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>

              <label className="asa-field">
                <span>District <b>*</b></span>
                <select
                  name="district"
                  value={form.district}
                  onChange={handleChange}
                  disabled={!form.state || districtsLoading}
                  required
                >
                  <option value="">
                    {!form.state
                      ? "Choose state first"
                      : districtsLoading
                      ? "Loading districts..."
                      : districts.length === 0
                      ? "No districts found"
                      : "Choose district"}
                  </option>
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>

              {INPUTS.map(({ name, label, placeholder, type = "text", full }) => (
                <label key={name} className={`asa-field ${full ? "asa-full" : ""}`}>
                  <span>{label} <b>*</b></span>
                  <input
                    name={name}
                    type={type}
                    min={type === "number" ? 0 : undefined}
                    placeholder={placeholder}
                    value={form[name]}
                    onChange={handleChange}
                    required
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="asa-panel">
            <h2>Service information</h2>
            {EDITORS.map(({ name, label }) => (
              <div className="asa-field asa-editor" key={name}>
                <span>{label} <b>*</b></span>
                <Editor
                  licenseKey="gpl"
                  value={form[name]}
                  init={EDITOR_CONFIG}
                  onEditorChange={(content) => update(name, content)}
                />
              </div>
            ))}
          </section>

          {message.text && (
            <div className={`asa-message ${message.type}`} role="alert">{message.text}</div>
          )}

          <div className="asa-form-actions">
            <button type="button" className="asa-cancel-button" onClick={handleReset} disabled={saving}>
              {isEditMode ? "Cancel" : "Clear form"}
            </button>
            <button type="submit" className="asa-save-button" disabled={saving}>
              {saving
                ? isEditMode
                  ? "Updating..."
                  : "Saving..."
                : isEditMode
                ? "Update service area"
                : "Save service area"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
