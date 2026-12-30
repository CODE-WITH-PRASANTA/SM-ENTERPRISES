import React, { useState } from "react";
import { Phone, MessageCircle, Trash2, Search } from "lucide-react";
import "./ContactInformation.css";

// Dummy data: API connect hone ke baad hata dena
const DUMMY = [
  { id: 1, date: "2026-12-31", name: "Rakesh Sahoo", phone: "9000000001", email: "rakesh@example.com", type: "New Water Purifier", message: "Need an RO purifier for a family of five.", status: "New" },
  { id: 2, date: "2026-12-30", name: "Priya Das", phone: "9000000002", email: "", type: "RO Service", message: "Water flow is very slow since last week.", status: "New" },
  { id: 3, date: "2026-12-29", name: "Amit Kumar", phone: "9000000003", email: "amit@example.com", type: "Filter Replacement", message: "Filter change required. Please visit in the evening.", status: "Contacted" },
  { id: 4, date: "2026-12-28", name: "Sunita Mohanty", phone: "9000000004", email: "sunita@example.com", type: "Commercial RO", message: "Need a purifier for a school with 200 students.", status: "Closed" },
];

const STATUSES = ["New", "Contacted", "Closed"];

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function ContactInformation({ data = DUMMY }) {
  const [rows, setRows] = useState(data);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const q = search.trim().toLowerCase();
  const list = rows.filter(
    (r) =>
      (filter === "All" || r.status === filter) &&
      [r.name, r.phone, r.email, r.type, r.message].join(" ").toLowerCase().includes(q)
  );

  const changeStatus = (id, status) =>
    setRows((all) => all.map((r) => (r.id === id ? { ...r, status } : r)));

  const remove = (row) => {
    if (window.confirm(`Delete enquiry from ${row.name}?`)) {
      setRows((all) => all.filter((r) => r.id !== row.id));
    }
  };

  return (
    <div className="ci-page">
      <header className="ci-header">
        <h1>Customer enquiries</h1>
        <p>Requests sent from the SM Enterprise website contact form.</p>
      </header>

      <div className="ci-stats">
        {["All", ...STATUSES].map((s) => (
          <button
            type="button"
            key={s}
            className={`ci-stat ${filter === s ? "active" : ""}`}
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
          >
            <strong>{s === "All" ? rows.length : rows.filter((r) => r.status === s).length}</strong>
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
                    <span className="ci-avatar">{r.name.charAt(0)}</span>
                    <div>
                      <strong>{r.name}</strong>
                      <span>+91 {r.phone}</span>
                      {r.email && <span>{r.email}</span>}
                    </div>
                  </div>
                </td>
                <td data-label="Looking for"><span className="ci-type">{r.type}</span></td>
                <td data-label="Requirement" className="ci-wide ci-message">{r.message}</td>
                <td data-label="Date" className="ci-date">{formatDate(r.date)}</td>
                <td data-label="Status">
                  <select
                    className={`ci-status ${r.status.toLowerCase()}`}
                    aria-label={`Status of ${r.name}`}
                    value={r.status}
                    onChange={(e) => changeStatus(r.id, e.target.value)}
                  >
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td className="ci-wide">
                  <div className="ci-actions">
                    <a href={`tel:+91${r.phone}`} aria-label={`Call ${r.name}`} title="Call">
                      <Phone size={17} />
                    </a>
                    <a className="wa" href={`https://wa.me/91${r.phone}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${r.name}`} title="WhatsApp">
                      <MessageCircle size={17} />
                    </a>
                    <button type="button" onClick={() => remove(r)} aria-label={`Delete ${r.name}`} title="Delete">
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {list.length === 0 && <p className="ci-empty">No enquiries found.</p>}
      </section>
    </div>
  );
}