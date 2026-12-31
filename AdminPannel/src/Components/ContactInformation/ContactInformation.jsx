import React, { useEffect, useState } from "react";
import { Phone, MessageCircle, Trash2, Search, RefreshCw } from "lucide-react";
import "./ContactInformation.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const ENQUIRIES_API = `${API_BASE}/api/enquiries`;

const STATUSES = ["New", "Contacted", "Closed"];

const formatDate = (value) => {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const normalizeEnquiry = (doc) => ({
  id: doc._id || doc.id,
  date: doc.createdAt || doc.date,
  name: doc.name || "",
  phone: doc.phone || "",
  email: doc.email || "",
  type: doc.subject || doc.type || "General Enquiry",
  message: doc.message || "",
  status: STATUSES.includes(doc.status) ? doc.status : "New",
});

export default function ContactInformation() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [toast, setToast] = useState("");

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const res = await fetch(ENQUIRIES_API);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to load enquiries.");
      }
      const list = Array.isArray(json.data) ? json.data : [];
      setRows(list.map(normalizeEnquiry));
    } catch (err) {
      setToast(err.message || "Unable to connect to backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const q = search.trim().toLowerCase();
  const list = rows.filter(
    (r) =>
      (filter === "All" || r.status === filter) &&
      [r.name, r.phone, r.email, r.type, r.message]
        .join(" ")
        .toLowerCase()
        .includes(q)
  );

  const changeStatus = async (id, status) => {
    try {
      const res = await fetch(`${ENQUIRIES_API}/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update status.");
      }
      setRows((all) => all.map((r) => (r.id === id ? { ...r, status } : r)));
      setToast(`Status updated to ${status}.`);
    } catch (err) {
      setToast(err.message || "Unable to update status.");
    }
  };

  const remove = async (row) => {
    if (!window.confirm(`Delete enquiry from ${row.name}?`)) return;
    try {
      const res = await fetch(`${ENQUIRIES_API}/${row.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete enquiry.");
      }
      setRows((all) => all.filter((r) => r.id !== row.id));
      setToast("Enquiry deleted successfully.");
    } catch (err) {
      setToast(err.message || "Unable to delete enquiry.");
    }
  };

  return (
    <div className="ci-page">
      <header className="ci-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h1>Customer enquiries</h1>
          <p>Requests sent from the SM Enterprise website contact form.</p>
        </div>
        <button
          type="button"
          onClick={fetchEnquiries}
          disabled={loading}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            height: 36,
            padding: "0 14px",
            borderRadius: 10,
            border: "1px solid rgba(11, 79, 168, 0.2)",
            background: "#fff",
            color: "#0b4fa8",
            fontWeight: 700,
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          <RefreshCw size={14} />
          <span>Refresh</span>
        </button>
      </header>

      {toast && (
        <div
          role="status"
          style={{
            marginBottom: 14,
            padding: "10px 14px",
            borderRadius: 10,
            background: "#eff6ff",
            border: "1px solid rgba(14, 165, 233, 0.35)",
            color: "#0b4fa8",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {toast}
        </div>
      )}

      <div className="ci-stats">
        {["All", ...STATUSES].map((s) => (
          <button
            type="button"
            key={s}
            className={`ci-stat ${filter === s ? "active" : ""}`}
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
          >
            <strong>
              {s === "All" ? rows.length : rows.filter((r) => r.status === s).length}
            </strong>
            {s}
          </button>
        ))}
      </div>

      <section className="ci-card">
        <label className="ci-search">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search enquiries"
            placeholder="Search name, phone or requirement"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        {loading ? (
          <p className="ci-empty">Loading enquiries...</p>
        ) : (
          <>
            <table className="ci-table">
              <thead>
                <tr>
                  {["Customer", "Looking for", "Requirement", "Date", "Status", "Actions"].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.id}>
                    <td className="ci-wide">
                      <div className="ci-customer">
                        <span className="ci-avatar">{r.name.charAt(0).toUpperCase()}</span>
                        <div>
                          <strong>{r.name}</strong>
                          <span>+91 {r.phone}</span>
                          {r.email && <span>{r.email}</span>}
                        </div>
                      </div>
                    </td>
                    <td data-label="Looking for">
                      <span className="ci-type">{r.type}</span>
                    </td>
                    <td data-label="Requirement" className="ci-wide ci-message">
                      {r.message}
                    </td>
                    <td data-label="Date" className="ci-date">
                      {formatDate(r.date)}
                    </td>
                    <td data-label="Status">
                      <select
                        className={`ci-status ${r.status.toLowerCase()}`}
                        aria-label={`Status of ${r.name}`}
                        value={r.status}
                        onChange={(e) => changeStatus(r.id, e.target.value)}
                      >
                        {STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="ci-wide">
                      <div className="ci-actions">
                        <a href={`tel:+91${r.phone}`} aria-label={`Call ${r.name}`} title="Call">
                          <Phone size={17} />
                        </a>
                        <a
                          className="wa"
                          href={`https://wa.me/91${r.phone}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`WhatsApp ${r.name}`}
                          title="WhatsApp"
                        >
                          <MessageCircle size={17} />
                        </a>
                        <button
                          type="button"
                          onClick={() => remove(r)}
                          aria-label={`Delete ${r.name}`}
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {list.length === 0 && <p className="ci-empty">No enquiries found.</p>}
          </>
        )}
      </section>
    </div>
  );
}
