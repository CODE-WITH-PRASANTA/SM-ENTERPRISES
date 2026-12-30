import React, { useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import "./AddServiceArea.css";

const TINYMCE_API_KEY = "YOUR_API_KEY"; // free key from tiny.cloud

// Add more states here
const DISTRICTS = {
  Odisha: ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Keonjhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"],
  Jharkhand: ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela Kharsawan", "Simdega", "West Singhbhum"],
};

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
  height: 260,
  menubar: false,
  branding: false,
  plugins: "lists link table code",
  toolbar:
    "undo redo | blocks | bold italic underline | bullist numlist | alignleft aligncenter alignright | link table | code",
  content_style: "body { font-family: Arial, sans-serif; font-size: 14px; color: #24394c; }",
};

const EMPTY = {
  state: "", district: "", address: "", location: "", inletTds: "",
  response: "", technician: "", description: "", availableService: "",
};

const hasText = (html) => html.replace(/<[^>]*>|&nbsp;/g, "").trim() !== "";

export default function AddServiceArea({ onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState({ type: "", text: "" });

  const update = (name, value) => {
    setForm((f) => ({ ...f, [name]: value, ...(name === "state" && { district: "" }) }));
    setMessage({ type: "", text: "" });
  };

  const handleChange = (e) => update(e.target.name, e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();

    const blank = INPUTS.some((i) => !form[i.name].trim());
    if (blank || EDITORS.some((i) => !hasText(form[i.name]))) {
      setMessage({ type: "error", text: "Please fill in all the fields." });
      return;
    }

    if (onSave) onSave(form);
    else console.log("Service area:", form);

    setForm(EMPTY);
    setMessage({ type: "success", text: "Service area saved." });
  };

  const handleReset = () => {
    setForm(EMPTY);
    setMessage({ type: "", text: "" });
  };

  return (
    <div className="asa-page">
      <header className="asa-header">
        <h1>Add service area</h1>
        <p>Enter the location, water quality and services for this area.</p>
      </header>

      <form className="asa-form" onSubmit={handleSubmit}>
        <section className="asa-panel">
          <h2>Area details</h2>
          <div className="asa-form-grid">
            <label className="asa-field">
              <span>State <b>*</b></span>
              <select name="state" value={form.state} onChange={handleChange} required>
                <option value="">Choose state</option>
                {Object.keys(DISTRICTS).map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>

            <label className="asa-field">
              <span>District <b>*</b></span>
              <select name="district" value={form.district} onChange={handleChange} disabled={!form.state} required>
                <option value="">{form.state ? "Choose district" : "Choose state first"}</option>
                {(DISTRICTS[form.state] || []).map((d) => <option key={d}>{d}</option>)}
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
                apiKey={TINYMCE_API_KEY}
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
          <button type="button" className="asa-cancel-button" onClick={handleReset}>Clear form</button>
          <button type="submit" className="asa-save-button">Save service area</button>
        </div>
      </form>
    </div>
  );
}