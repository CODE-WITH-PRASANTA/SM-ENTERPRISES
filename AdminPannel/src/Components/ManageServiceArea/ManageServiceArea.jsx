import React, { useEffect, useRef, useState } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  X,
  AlertTriangle,
  Check,
  MapPinned,
  Building2,
  MapPin,
  Activity,
  Clock3,
  Users,
  Layers3,
  Search,
  Plus,
  Tag,
  CheckCircle2,
  Save,
} from "lucide-react";

import "./ManageServiceArea.css";

const STORAGE_KEY = "sm_enterprises_service_areas";
const DEMO_SEEDED_KEY = "sm_enterprises_service_area_demo_seeded";

const DEMO_LOCATIONS = [
  {
    id: 1001,
    city: "Bhubaneswar",
    region: "Capital Region",
    description:
      "Water purifier installation, maintenance and repair services across Bhubaneswar.",
    cards: [
      {
        id: 1101,
        name: "Patia",
        pincode: "751024",
        state: "Odisha",
        inletTds: "Check on inspection",
        response: "Within 24 hours",
        technicians: "Available",
        highlight: "TDS test on inspection",
        details:
          "RO water purifier installation, servicing, filter replacement and regular maintenance available in Patia.",
      },
      {
        id: 1102,
        name: "Khandagiri",
        pincode: "751030",
        state: "Odisha",
        inletTds: "Check on inspection",
        response: "Same day response",
        technicians: "Available",
        highlight: "Free initial inspection",
        details:
          "Complete water purifier repair and maintenance services for residential and commercial customers.",
      },
    ],
  },
  {
    id: 2001,
    city: "Cuttack",
    region: "Urban Service Region",
    description:
      "Professional water purifier services covering major residential and commercial areas of Cuttack.",
    cards: [
      {
        id: 2101,
        name: "Badambadi",
        pincode: "753012",
        state: "Odisha",
        inletTds: "Check on inspection",
        response: "Within 24 hours",
        technicians: "Available",
        highlight: "Expert RO technicians",
        details:
          "RO installation, water quality testing, filter replacement and purifier repair services.",
      },
      {
        id: 2102,
        name: "College Square",
        pincode: "753003",
        state: "Odisha",
        inletTds: "Check on inspection",
        response: "Same day response",
        technicians: "Available",
        highlight: "Quick service support",
        details:
          "Water purifier servicing and maintenance for homes, offices and commercial properties.",
      },
    ],
  },
];

const createCard = () => ({
  id: Date.now() + Math.random(),
  name: "",
  pincode: "",
  state: "Odisha",
  inletTds: "",
  response: "",
  technicians: "",
  highlight: "",
  details: "",
});

const cloneLocation = (location) => ({
  ...location,
  cards: (location.cards || []).map((card) => ({ ...card })),
});

const readLocations = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const demoSeeded = localStorage.getItem(DEMO_SEEDED_KEY);

    if (saved !== null) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }

      if (demoSeeded === "true") {
        return [];
      }
    }

    if (demoSeeded !== "true") {
      localStorage.setItem(DEMO_SEEDED_KEY, "true");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_LOCATIONS));
      return DEMO_LOCATIONS;
    }

    return [];
  } catch (error) {
    console.error("Unable to load service areas:", error);
    return DEMO_LOCATIONS;
  }
};

const HEADINGS = {
  view: {
    title: "Service Area Details",
    icon: Eye,
  },
  edit: {
    title: "Edit Service Area",
    icon: Pencil,
  },
  delete: {
    title: "Delete Service Area",
    icon: AlertTriangle,
  },
};

const ManageServiceArea = () => {
  const [locations, setLocations] = useState(readLocations);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState("");

  const dialogRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
    } catch (error) {
      console.error("Unable to save service areas:", error);
    }
  }, [locations]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (modal && !dialog.open) {
      dialog.showModal();
    }

    if (!modal && dialog.open) {
      dialog.close();
    }
  }, [modal]);

  const openModal = (type, location) => {
    setError("");
    setDraft(cloneLocation(location));
    setModal({
      type,
      location,
    });
  };

  const closeModal = () => {
    setModal(null);
    setDraft(null);
    setError("");
  };

  const updateLocation = (name, value) => {
    setDraft((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const updateCard = (cardId, name, value) => {
    setDraft((prev) => ({
      ...prev,
      cards: prev.cards.map((card) =>
        card.id === cardId
          ? { ...card, [name]: value }
          : card
      ),
    }));

    setError("");
  };

  const addCard = () => {
    setDraft((prev) => ({
      ...prev,
      cards: [...prev.cards, createCard()],
    }));
  };

  const removeCard = (cardId) => {
    setDraft((prev) => ({
      ...prev,
      cards:
        prev.cards.length > 1
          ? prev.cards.filter((card) => card.id !== cardId)
          : prev.cards,
    }));
  };

  const saveEdit = (event) => {
    event.preventDefault();

    if (!draft.city.trim()) {
      setError("Please enter the city or location name.");
      return;
    }

    if (!draft.cards || draft.cards.length === 0) {
      setError("Please add at least one service card.");
      return;
    }

    const incompleteCard = draft.cards.some(
      (card) =>
        !card.name.trim() ||
        !card.pincode.trim() ||
        !card.inletTds.trim() ||
        !card.response.trim() ||
        !card.technicians.trim()
    );

    if (incompleteCard) {
      setError("Please complete all required service-card fields.");
      return;
    }

    const updatedLocation = {
      ...draft,
      city: draft.city.trim(),
      region: draft.region.trim(),
      description: draft.description.trim(),
      cards: draft.cards.map((card) => ({
        ...card,
        name: card.name.trim(),
        pincode: card.pincode.trim(),
        state: card.state.trim(),
        inletTds: card.inletTds.trim(),
        response: card.response.trim(),
        technicians: card.technicians.trim(),
        highlight: card.highlight.trim(),
        details: card.details.trim(),
      })),
    };

    setLocations((prev) =>
      prev.map((item) =>
        item.id === modal.location.id
          ? {
              ...updatedLocation,
              id: modal.location.id,
            }
          : item
      )
    );

    closeModal();
  };

  const deleteLocation = () => {
    if (!modal?.location) return;

    setLocations((prev) =>
      prev.filter((item) => item.id !== modal.location.id)
    );

    closeModal();
  };

  const filteredLocations = locations.filter((item) => {
    const cardText = (item.cards || [])
      .map(
        (card) =>
          `${card.name} ${card.pincode} ${card.state} ${card.highlight}`
      )
      .join(" ");

    return `${item.city} ${item.region} ${item.description} ${cardText}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
  });

  const totalCards = locations.reduce(
    (total, item) => total + (item.cards?.length || 0),
    0
  );

  const totalStates = new Set(
    locations
      .flatMap((item) => item.cards || [])
      .map((card) => card.state)
      .filter(Boolean)
  ).size;

  const selectedLocation = modal?.location;
  const HeadIcon = modal ? HEADINGS[modal.type].icon : null;

  return (
    <div className="msa-page">
      {/* PAGE HEADER */}
      <header className="msa-header">
        <div className="msa-heading-content">
          <div className="msa-heading-icon">
            <MapPinned size={24} />
          </div>

          <div className="msa-heading-text">
            <span className="msa-eyebrow">
              SERVICE AREA MANAGEMENT
            </span>

            <h1>Manage Service Areas</h1>

            <p>
              View, organize and manage your service locations and
              coverage details.
            </p>
          </div>
        </div>

        <div className="msa-search-box">
          <Search size={19} />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search service areas..."
            aria-label="Search service areas"
          />

          {search && (
            <button
              type="button"
              className="msa-search-clear"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </header>

      {/* SUMMARY */}
      <section className="msa-summary">
        <div className="msa-summary-item">
          <div className="msa-summary-icon">
            <MapPinned size={21} />
          </div>

          <div>
            <span>Total Service Areas</span>
            <strong>{locations.length}</strong>
          </div>
        </div>

        <div className="msa-summary-item">
          <div className="msa-summary-icon">
            <Layers3 size={21} />
          </div>

          <div>
            <span>Total Service Cards</span>
            <strong>{totalCards}</strong>
          </div>
        </div>

        <div className="msa-summary-item">
          <div className="msa-summary-icon">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Service States</span>
            <strong>{totalStates}</strong>
          </div>
        </div>
      </section>

      {/* SERVICE AREA INVENTORY */}
      <section className="msa-section">
        <div className="msa-section-head">
          <div>
            <h2>Service Area Inventory</h2>
            <p>
              All your registered service locations and service cards
              in one place.
            </p>
          </div>

          <span className="msa-count">
            {filteredLocations.length}{" "}
            {filteredLocations.length === 1 ? "Location" : "Locations"}
          </span>
        </div>

        {filteredLocations.length > 0 ? (
          <div className="msa-location-grid">
            {filteredLocations.map((item) => (
              <article className="msa-location-card" key={item.id}>
                {/* LOCATION HEADER */}
                <div className="msa-location-top">
                  <div className="msa-location-title">
                    <div className="msa-location-icon">
                      <Building2 size={21} />
                    </div>

                    <div className="msa-location-title-text">
                      <h3>{item.city}</h3>
                      <p>{item.region || "Service Location"}</p>
                    </div>
                  </div>

                  <span className="msa-location-count">
                    <Layers3 size={14} />
                    {item.cards?.length || 0} Cards
                  </span>
                </div>

                {/* DESCRIPTION */}
                {item.description && (
                  <p className="msa-location-description">
                    {item.description}
                  </p>
                )}

                {/* SERVICE CARDS */}
                <div className="msa-saved-cards">
                  {(item.cards || []).map((card) => (
                    <div className="msa-saved-card" key={card.id}>
                      <div className="msa-saved-card-head">
                        <h4>{card.name}</h4>

                        <span className="msa-state-badge">
                          {card.state || "India"}
                        </span>
                      </div>

                      <div className="msa-pincode">
                        <MapPin size={14} />
                        <span>PIN: {card.pincode}</span>
                      </div>

                      <div className="msa-card-details">
                        <div className="msa-detail-row">
                          <span>
                            <Activity size={14} />
                            Inlet TDS
                          </span>
                          <strong>{card.inletTds || "-"}</strong>
                        </div>

                        <div className="msa-detail-row">
                          <span>
                            <Clock3 size={14} />
                            Response
                          </span>
                          <strong>{card.response || "-"}</strong>
                        </div>

                        <div className="msa-detail-row">
                          <span>
                            <Users size={14} />
                            Technicians
                          </span>
                          <strong>{card.technicians || "-"}</strong>
                        </div>
                      </div>

                      {card.highlight && (
                        <span className="msa-highlight">
                          <Tag size={13} />
                          {card.highlight}
                        </span>
                      )}

                      {card.details && (
                        <p className="msa-saved-description">
                          {card.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* CARD ACTIONS */}
                <div className="msa-location-actions">
                  <button
                    type="button"
                    className="msa-view-button"
                    onClick={() => openModal("view", item)}
                    title="View service area"
                  >
                    <Eye size={16} />
                    View
                  </button>

                  <button
                    type="button"
                    className="msa-edit-button"
                    onClick={() => openModal("edit", item)}
                    title="Edit service area"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="msa-delete-button"
                    onClick={() => openModal("delete", item)}
                    title="Delete service area"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="msa-empty">
            <div className="msa-empty-icon">
              <MapPinned size={36} />
            </div>

            <h3>
              {search
                ? "No Matching Service Areas"
                : "No Service Areas Found"}
            </h3>

            <p>
              {search
                ? "Try searching with a different location, area or pincode."
                : "There are no service areas available in your inventory."}
            </p>

            {search && (
              <button
                type="button"
                className="msa-clear-search"
                onClick={() => setSearch("")}
              >
                <X size={15} />
                Clear Search
              </button>
            )}
          </div>
        )}
      </section>

      {/* POPUP DIALOG */}
      <dialog
        ref={dialogRef}
        className={`msa-dialog ${modal ? `is-${modal.type}` : ""}`}
        onClose={closeModal}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeModal();
          }
        }}
        aria-labelledby="msa-dialog-title"
      >
        {modal && selectedLocation && (
          <div className="msa-modal-box">
            {/* MODAL HEADER */}
            <header className="msa-modal-header">
              <span className="msa-modal-badge">
                <HeadIcon size={20} />
              </span>

              <div className="msa-modal-heading">
                <h2 id="msa-dialog-title">
                  {HEADINGS[modal.type].title}
                </h2>

                <p>{selectedLocation.city}</p>
              </div>

              <button
                type="button"
                className="msa-modal-close"
                onClick={closeModal}
                aria-label="Close popup"
              >
                <X size={19} />
              </button>
            </header>

            {/* VIEW POPUP */}
            {modal.type === "view" && (
              <>
                <div className="msa-modal-body msa-view-body">
                  <div className="msa-view-location">
                    <div className="msa-view-location-icon">
                      <Building2 size={25} />
                    </div>

                    <div>
                      <h3>{selectedLocation.city}</h3>
                      <p>
                        {selectedLocation.region || "Service Location"}
                      </p>
                    </div>
                  </div>

                  {selectedLocation.description && (
                    <p className="msa-view-description">
                      {selectedLocation.description}
                    </p>
                  )}

                  <div className="msa-view-summary">
                    <div>
                      <span>Total Service Cards</span>
                      <strong>
                        {selectedLocation.cards?.length || 0}
                      </strong>
                    </div>

                    <div>
                      <span>Region</span>
                      <strong>
                        {selectedLocation.region || "-"}
                      </strong>
                    </div>
                  </div>

                  <div className="msa-view-section-title">
                    <h3>Service Coverage Details</h3>
                    <span>
                      {selectedLocation.cards?.length || 0} Areas
                    </span>
                  </div>

                  <div className="msa-view-cards">
                    {(selectedLocation.cards || []).map((card) => (
                      <div className="msa-view-card" key={card.id}>
                        <div className="msa-view-card-head">
                          <div>
                            <h4>{card.name}</h4>
                            <span>
                              <MapPin size={13} />
                              {card.pincode}
                            </span>
                          </div>

                          <span className="msa-state-badge">
                            {card.state}
                          </span>
                        </div>

                        <div className="msa-view-detail-grid">
                          <div>
                            <span>Inlet TDS</span>
                            <strong>{card.inletTds || "-"}</strong>
                          </div>

                          <div>
                            <span>Response</span>
                            <strong>{card.response || "-"}</strong>
                          </div>

                          <div>
                            <span>Technicians</span>
                            <strong>{card.technicians || "-"}</strong>
                          </div>

                          <div>
                            <span>Highlight</span>
                            <strong>{card.highlight || "-"}</strong>
                          </div>
                        </div>

                        {card.details && (
                          <p className="msa-view-card-description">
                            {card.details}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <footer className="msa-modal-footer">
                  <button
                    type="button"
                    className="msa-cancel-button"
                    onClick={closeModal}
                  >
                    <X size={16} />
                    Close
                  </button>

                  <button
                    type="button"
                    className="msa-primary-button"
                    onClick={() => openModal("edit", selectedLocation)}
                  >
                    <Pencil size={16} />
                    Edit Service Area
                  </button>
                </footer>
              </>
            )}

            {/* EDIT POPUP */}
            {modal.type === "edit" && draft && (
              <form onSubmit={saveEdit}>
                <div className="msa-modal-body msa-edit-body">
                  <section className="msa-edit-section">
                    <div className="msa-edit-section-heading">
                      <div className="msa-edit-section-icon">
                        <Building2 size={18} />
                      </div>

                      <div>
                        <h3>Location Information</h3>
                        <p>Update the main service location details.</p>
                      </div>
                    </div>

                    <div className="msa-edit-grid">
                      <label className="msa-field msa-field-wide">
                        City / Location Name <b>*</b>
                        <input
                          type="text"
                          value={draft.city}
                          onChange={(event) =>
                            updateLocation("city", event.target.value)
                          }
                          placeholder="Enter city or location"
                          required
                        />
                      </label>

                      <label className="msa-field msa-field-wide">
                        Region / Area Type
                        <input
                          type="text"
                          value={draft.region || ""}
                          onChange={(event) =>
                            updateLocation("region", event.target.value)
                          }
                          placeholder="Enter region or area type"
                        />
                      </label>

                      <label className="msa-field msa-field-wide">
                        Location Description
                        <textarea
                          rows={3}
                          value={draft.description || ""}
                          onChange={(event) =>
                            updateLocation(
                              "description",
                              event.target.value
                            )
                          }
                          placeholder="Describe this service location..."
                        />
                      </label>
                    </div>
                  </section>

                  <section className="msa-edit-section">
                    <div className="msa-edit-service-heading">
                      <div className="msa-edit-section-heading">
                        <div className="msa-edit-section-icon">
                          <Layers3 size={18} />
                        </div>

                        <div>
                          <h3>Service Cards</h3>
                          <p>
                            Edit the service areas covered by this location.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="msa-add-card-button"
                        onClick={addCard}
                      >
                        <Plus size={15} />
                        Add Card
                      </button>
                    </div>

                    <div className="msa-edit-card-list">
                      {draft.cards.map((card, index) => (
                        <div className="msa-edit-card" key={card.id}>
                          <div className="msa-edit-card-heading">
                            <div>
                              <span>
                                SERVICE CARD{" "}
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <h4>{card.name || "New Service Card"}</h4>
                            </div>

                            <button
                              type="button"
                              className="msa-remove-card-button"
                              onClick={() => removeCard(card.id)}
                              disabled={draft.cards.length === 1}
                              title="Remove service card"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          <div className="msa-edit-grid">
                            <label className="msa-field">
                              Location / Area Name <b>*</b>
                              <input
                                type="text"
                                value={card.name}
                                onChange={(event) =>
                                  updateCard(
                                    card.id,
                                    "name",
                                    event.target.value
                                  )
                                }
                                placeholder="e.g. Patia"
                                required
                              />
                            </label>

                            <label className="msa-field">
                              Pincode <b>*</b>
                              <input
                                type="text"
                                inputMode="numeric"
                                maxLength={6}
                                value={card.pincode}
                                onChange={(event) =>
                                  updateCard(
                                    card.id,
                                    "pincode",
                                    event.target.value.replace(/\D/g, "")
                                  )
                                }
                                placeholder="e.g. 751024"
                                required
                              />
                            </label>

                            <label className="msa-field">
                              State <b>*</b>
                              <input
                                type="text"
                                value={card.state}
                                onChange={(event) =>
                                  updateCard(
                                    card.id,
                                    "state",
                                    event.target.value
                                  )
                                }
                                placeholder="Enter state"
                                required
                              />
                            </label>

                            <label className="msa-field">
                              Inlet TDS <b>*</b>
                              <input
                                type="text"
                                value={card.inletTds}
                                onChange={(event) =>
                                  updateCard(
                                    card.id,
                                    "inletTds",
                                    event.target.value
                                  )
                                }
                                placeholder="Enter inlet TDS"
                                required
                              />
                            </label>

                            <label className="msa-field">
                              Response <b>*</b>
                              <input
                                type="text"
                                value={card.response}
                                onChange={(event) =>
                                  updateCard(
                                    card.id,
                                    "response",
                                    event.target.value
                                  )
                                }
                                placeholder="Enter response time"
                                required
                              />
                            </label>

                            <label className="msa-field">
                              Technicians <b>*</b>
                              <input
                                type="text"
                                value={card.technicians}
                                onChange={(event) =>
                                  updateCard(
                                    card.id,
                                    "technicians",
                                    event.target.value
                                  )
                                }
                                placeholder="Technician availability"
                                required
                              />
                            </label>

                            <label className="msa-field msa-field-wide">
                              Service Highlight / Badge Text
                              <input
                                type="text"
                                value={card.highlight || ""}
                                onChange={(event) =>
                                  updateCard(
                                    card.id,
                                    "highlight",
                                    event.target.value
                                  )
                                }
                                placeholder="e.g. TDS test on inspection"
                              />
                            </label>

                            <label className="msa-field msa-field-wide">
                              Service Details
                              <textarea
                                rows={3}
                                value={card.details || ""}
                                onChange={(event) =>
                                  updateCard(
                                    card.id,
                                    "details",
                                    event.target.value
                                  )
                                }
                                placeholder="Enter service details..."
                              />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {error && (
                    <div className="msa-form-error">
                      <AlertTriangle size={16} />
                      {error}
                    </div>
                  )}
                </div>

                <footer className="msa-modal-footer">
                  <button
                    type="button"
                    className="msa-cancel-button"
                    onClick={closeModal}
                  >
                    <X size={16} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="msa-primary-button"
                  >
                    <Save size={16} />
                    Save Changes
                  </button>
                </footer>
              </form>
            )}

            {/* DELETE POPUP */}
            {modal.type === "delete" && (
              <>
                <div className="msa-modal-body msa-delete-body">
                  <div className="msa-delete-icon">
                    <AlertTriangle size={32} />
                  </div>

                  <h3>Delete "{selectedLocation.city}"?</h3>

                  <p>
                    Are you sure you want to delete this service area and
                    all its service cards? This action cannot be undone.
                  </p>

                  <div className="msa-delete-summary">
                    <span>Service cards to be deleted</span>
                    <strong>
                      {selectedLocation.cards?.length || 0}
                    </strong>
                  </div>
                </div>

                <footer className="msa-modal-footer">
                  <button
                    type="button"
                    className="msa-cancel-button"
                    onClick={closeModal}
                  >
                    <X size={16} />
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="msa-confirm-delete-button"
                    onClick={deleteLocation}
                  >
                    <Trash2 size={16} />
                    Delete Service Area
                  </button>
                </footer>
              </>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
};

export default ManageServiceArea;