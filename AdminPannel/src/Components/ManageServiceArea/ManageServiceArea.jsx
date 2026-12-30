import React, { useEffect, useState } from "react";
import { MapPin, Pencil, Trash2, Search } from "lucide-react";
import "./ManageServiceArea.css";

const STORAGE_KEY = "sm_service_areas_v2";
const PER_PAGE = 9;

const DEMO_AREAS = [
  { id: 1, state: "Odisha", district: "Khordha", address: "Near KIIT Square, Patia, Bhubaneswar", location: "Patia", inletTds: "450", response: "Within 24 hours", technician: "Rakesh Sahoo", description: "<p>Water purifier installation and maintenance for homes and offices.</p>", availableService: "<ul><li>RO installation</li><li>Filter replacement</li><li>TDS testing</li></ul>" },
  { id: 2, state: "Odisha", district: "Cuttack", address: "Main Road, Badambadi, Cuttack", location: "Badambadi", inletTds: "520", response: "Same day", technician: "Manas Das", description: "<p>Quick repair support for residential and commercial purifiers.</p>", availableService: "<ul><li>Repair</li><li>Annual maintenance</li></ul>" },
  { id: 3, state: "Jharkhand", district: "Ranchi", address: "Circular Road, Lalpur, Ranchi", location: "Lalpur", inletTds: "380", response: "Within 48 hours", technician: "Amit Kumar", description: "<p>Scheduled servicing with water quality checks.</p>", availableService: "<ul><li>Water testing</li><li>Servicing</li></ul>" },
];

// Turns editor HTML into safe plain text for the cards
const toText = (html = "") =>
  new DOMParser()
    .parseFromString(html.replace(/<\/(p|li|h\d|td)>|<br\s*\/?>/g, "$& "), "text/html")
    .body.textContent.replace(/\s+/g, " ")
    .trim();

const readAreas = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : DEMO_AREAS;
  } catch {
    return DEMO_AREAS;
  }
};

export default function ManageServiceArea({ onEdit }) {
  const [areas, setAreas] = useState(readAreas);
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(areas));
    } catch (e) {
      console.error("Unable to save service areas:", e);
    }
  }, [areas]);

  const states = [...new Set(areas.map((a) => a.state))];
  const activeState = states.includes(stateFilter) ? stateFilter : "";
  const query = search.trim().toLowerCase();

  const filtered = areas.filter(
    (a) =>
      (!activeState || a.state === activeState) &&
      [a.location, a.address, a.district, a.state, a.technician]
        .join(" ")
        .toLowerCase()
        .includes(query)
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const remove = () => {
    setAreas((all) => all.filter((a) => a.id !== toDelete.id));
    setToDelete(null);
  };

  return (
    <div className="msa-page">
      <header className="msa-header">
        <div>
          <h1>Manage service areas</h1>
          <p>{filtered.length} of {areas.length} areas shown</p>
        </div>

        <div className="msa-toolbar">
          <label className="msa-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search area, district, technician"
              aria-label="Search service areas"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </label>
          <select
            aria-label="Filter by state"
            value={activeState}
            onChange={(e) => { setStateFilter(e.target.value); setPage(1); }}
          >
            <option value="">All states</option>
            {states.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </header>

      {visible.length === 0 ? (
        <div className="msa-empty">No service areas found.</div>
      ) : (
        <div className="msa-grid">
          {visible.map((a) => (
            <article className="msa-card" key={a.id}>
              <div className="msa-card-top">
                <span className="msa-pin"><MapPin size={20} /></span>
                <div>
                  <h3>{a.location}</h3>
                  <p>{a.district}, {a.state}</p>
                </div>
              </div>

              <p className="msa-address">{a.address}</p>

              <dl className="msa-facts">
                <div><dt>Inlet TDS</dt><dd>{a.inletTds} ppm</dd></div>
                <div><dt>Response</dt><dd>{a.response}</dd></div>
                <div><dt>Technician</dt><dd>{a.technician}</dd></div>
              </dl>

              <h4>Description</h4>
              <p className="msa-clamp">{toText(a.description)}</p>
              <h4>Available service</h4>
              <p className="msa-clamp">{toText(a.availableService)}</p>

              {/^https?:\/\//.test(a.location) && (
                <a href={a.location} target="_blank" rel="noreferrer">Open map</a>
              )}

              <div className="msa-actions">
                <button type="button" className="msa-btn msa-edit" onClick={() => onEdit?.(a)}>
                  <Pencil size={16} /> Edit
                </button>
                <button type="button" className="msa-btn msa-delete" onClick={() => setToDelete(a)}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav className="msa-pagination" aria-label="Pages">
          <button type="button" className="msa-btn" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
          <span>Page {current} of {pages}</span>
          <button type="button" className="msa-btn" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
        </nav>
      )}

      {toDelete && (
        <div className="msa-overlay" onKeyDown={(e) => e.key === "Escape" && setToDelete(null)}>
          <div className="msa-confirm" role="alertdialog" aria-modal="true" aria-label="Delete service area">
            <h2>Delete {toDelete.location}?</h2>
            <p>This cannot be undone.</p>
            <div>
              <button type="button" className="msa-btn" onClick={() => setToDelete(null)} autoFocus>Cancel</button>
              <button type="button" className="msa-btn msa-delete" onClick={remove}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}