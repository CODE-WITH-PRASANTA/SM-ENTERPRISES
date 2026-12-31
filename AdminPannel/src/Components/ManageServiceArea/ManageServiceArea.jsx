import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapPin, Pencil, Plus, Trash2, Search } from "lucide-react";
import "./ManageServiceArea.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5002";
const SERVICE_AREAS_API = `${API_BASE}/api/service-areas`;
const PER_PAGE = 9;

// Turns editor HTML into safe plain text for the cards
const toText = (html = "") =>
  new DOMParser()
    .parseFromString(String(html).replace(/<\/(p|li|h\d|td)>|<br\s*\/?>/g, "$& "), "text/html")
    .body.textContent.replace(/\s+/g, " ")
    .trim();

export default function ManageServiceArea() {
  const navigate = useNavigate();
  const location = useLocation();

  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(() => location.state?.toast || "");

  useEffect(() => {
    if (location.state?.toast) {
      setToast(location.state.toast);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchAreas = async () => {
      try {
        setLoading(true);
        const res = await fetch(SERVICE_AREAS_API, { signal: controller.signal });
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.message || "Failed to load service areas.");
        }
        setAreas(Array.isArray(json.data) ? json.data : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        setToast(err.message || "Unable to connect to backend server.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchAreas();
    return () => controller.abort();
  }, []);

  const states = [...new Set(areas.map((a) => a.state).filter(Boolean))];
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

  const remove = async () => {
    if (!toDelete) return;
    try {
      setDeleting(true);
      const res = await fetch(`${SERVICE_AREAS_API}/${toDelete._id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete service area.");
      }
      setAreas((all) => all.filter((a) => a._id !== toDelete._id));
      setToast(`"${toDelete.location}" deleted successfully.`);
      setToDelete(null);
    } catch (err) {
      setToast(err.message || "Unable to delete service area.");
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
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
          <button
            type="button"
            className="msa-btn"
            style={{
              background: "linear-gradient(135deg, #061a3d, #1d6fd6)",
              color: "#fff",
              border: "none",
            }}
            onClick={() => navigate("/admin/service-area/add")}
          >
            <Plus size={16} /> Add Area
          </button>
        </div>
      </header>

      {toast && (
        <div
          role="status"
          style={{
            marginBottom: 16,
            padding: "11px 16px",
            borderRadius: 10,
            background: "#eff6ff",
            border: "1px solid rgba(14, 165, 233, 0.35)",
            color: "#0b4fa8",
            fontSize: 13.5,
            fontWeight: 600,
          }}
        >
          {toast}
        </div>
      )}

      {loading ? (
        <div className="msa-empty">Loading service areas...</div>
      ) : visible.length === 0 ? (
        <div className="msa-empty">No service areas found.</div>
      ) : (
        <div className="msa-grid">
          {visible.map((a) => (
            <article className="msa-card" key={a._id}>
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
                <button
                  type="button"
                  className="msa-btn msa-edit"
                  onClick={() => navigate(`/admin/service-area/add/${a._id}`)}
                >
                  <Pencil size={16} /> Edit
                </button>
                <button
                  type="button"
                  className="msa-btn msa-delete"
                  onClick={() => setToDelete(a)}
                >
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
              <button type="button" className="msa-btn msa-delete" onClick={remove} disabled={deleting}>
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
