import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  MapPinned,
  Plus,
  Trash2,
  Pencil,
  Save,
  X,
  Building2,
  MapPin,
  Activity,
  Clock3,
  Users,
  ChevronDown,
  ExternalLink,
  Search,
  Layers3,
  CheckCircle2,
} from "lucide-react";

import "./AddServiceArea.css";

const STORAGE_KEY = "sm_enterprises_service_areas";

const createCard = () => ({
  id: Date.now() + Math.random(),
  name: "",
  pincode: "",
  state: "Odisha",
  inletTds: "",
  response: "",
  technicians: "",
  highlight: "TDS test on inspection",
  details: "",
});

const createLocation = () => ({
  id: Date.now(),
  city: "",
  region: "",
  description: "",
  cards: [createCard()],
});

const readLocations = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const AddServiceArea = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isManage = location.pathname.endsWith("/manage");

  const [locations, setLocations] = useState(readLocations);
  const [form, setForm] = useState(createLocation);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
  }, [locations]);

  useEffect(() => {
    setMessage("");
  }, [location.pathname]);

  const updateLocation = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateCard = (cardId, name, value) => {
    setForm((prev) => ({
      ...prev,
      cards: prev.cards.map((card) =>
        card.id === cardId
          ? { ...card, [name]: value }
          : card
      ),
    }));
  };

  const addCard = () => {
    setForm((prev) => ({
      ...prev,
      cards: [...prev.cards, createCard()],
    }));
  };

  const removeCard = (cardId) => {
    setForm((prev) => ({
      ...prev,
      cards:
        prev.cards.length > 1
          ? prev.cards.filter((card) => card.id !== cardId)
          : prev.cards,
    }));
  };

  const resetForm = () => {
    setForm(createLocation());
    setEditingId(null);
    setMessage("");
  };

  const saveLocation = (e) => {
    e.preventDefault();

    if (!form.city.trim()) {
      setMessage("Please enter the city or location name.");
      return;
    }

    if (!form.cards.length) {
      setMessage("Please add at least one service card.");
      return;
    }

    const incompleteCard = form.cards.some(
      (card) =>
        !card.name.trim() ||
        !card.pincode.trim() ||
        !card.inletTds.trim() ||
        !card.response.trim() ||
        !card.technicians.trim()
    );

    if (incompleteCard) {
      setMessage(
        "Please complete all required service-card fields."
      );
      return;
    }

    const updatedLocation = {
      ...form,
      city: form.city.trim(),
      region: form.region.trim(),
      description: form.description.trim(),
      cards: form.cards.map((card) => ({
        ...card,
        name: card.name.trim(),
        pincode: card.pincode.trim(),
        inletTds: card.inletTds.trim(),
        response: card.response.trim(),
        technicians: card.technicians.trim(),
        details: card.details.trim(),
      })),
    };

    if (editingId) {
      setLocations((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...updatedLocation, id: editingId }
            : item
        )
      );

      setMessage("Service area updated successfully.");
    } else {
      setLocations((prev) => [
        ...prev,
        {
          ...updatedLocation,
          id: Date.now(),
        },
      ]);

      setMessage("Service area added successfully.");
    }

    resetForm();
    navigate("/admin/service-area/manage");
  };

  const editLocation = (item) => {
    setForm({
      ...item,
      cards: item.cards.map((card) => ({ ...card })),
    });

    setEditingId(item.id);
    setMessage("");
    navigate("/admin/service-area/add");
  };

  const deleteLocation = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service area?"
    );

    if (!confirmed) return;

    setLocations((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const filteredLocations = locations.filter((item) =>
    `${item.city} ${item.region} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="asa-page">

      {/* PAGE HEADER */}
      <div className="asa-header">
        <div className="asa-header-left">
          <div className="asa-header-icon">
            <MapPinned size={25} />
          </div>

          <div>
            <span className="asa-eyebrow">
              SERVICE AREA MANAGEMENT
            </span>

            <h1>
              {isManage
                ? "Manage Service Areas"
                : editingId
                ? "Edit Service Area"
                : "Add Service Area"}
            </h1>

            <p>
              Manage service locations and their availability
              information.
            </p>
          </div>
        </div>

        {isManage && (
          <button
            type="button"
            className="asa-add-button"
            onClick={() => {
              resetForm();
              navigate("/admin/service-area/add");
            }}
          >
            <Plus size={18} />
            Add Service Area
          </button>
        )}
      </div>

      {/* SUMMARY */}
      <div className="asa-summary">

        <div className="asa-summary-card">
          <span className="asa-summary-icon">
            <MapPinned size={21} />
          </span>

          <div>
            <span>Total Locations</span>
            <strong>{locations.length}</strong>
          </div>
        </div>

        <div className="asa-summary-card">
          <span className="asa-summary-icon">
            <Layers3 size={21} />
          </span>

          <div>
            <span>Total Service Cards</span>
            <strong>
              {locations.reduce(
                (total, item) =>
                  total + (item.cards?.length || 0),
                0
              )}
            </strong>
          </div>
        </div>

        <div className="asa-summary-card">
          <span className="asa-summary-icon">
            <CheckCircle2 size={21} />
          </span>

          <div>
            <span>Service States</span>
            <strong>
              {new Set(
                locations.map((item) => item.region).filter(Boolean)
              ).size}
            </strong>
          </div>
        </div>

      </div>

      {/* ADD SERVICE AREA */}
      {!isManage && (
        <form className="asa-form" onSubmit={saveLocation}>

          {/* LOCATION INFORMATION */}
          <section className="asa-panel">

            <div className="asa-panel-heading">
              <div className="asa-panel-heading-icon">
                <Building2 size={20} />
              </div>

              <div>
                <h2>Location Information</h2>
                <p>
                  Enter the main city or service-area information.
                </p>
              </div>
            </div>

            <div className="asa-form-grid">

              <label className="asa-field">
                <span>
                  City / Location Name <b>*</b>
                </span>

                <input
                  type="text"
                  placeholder="e.g. Bhubaneswar"
                  value={form.city}
                  onChange={(e) =>
                    updateLocation("city", e.target.value)
                  }
                  required
                />
              </label>

              <label className="asa-field">
                <span>Region / Area Type</span>

                <input
                  type="text"
                  placeholder="e.g. Capital Region"
                  value={form.region}
                  onChange={(e) =>
                    updateLocation("region", e.target.value)
                  }
                />
              </label>

              <label className="asa-field asa-full">
                <span>Location Description</span>

                <textarea
                  rows={3}
                  placeholder="Describe the service coverage for this city..."
                  value={form.description}
                  onChange={(e) =>
                    updateLocation("description", e.target.value)
                  }
                />
              </label>

            </div>
          </section>

          {/* SERVICE CARDS */}
          <section className="asa-panel">

            <div className="asa-panel-heading asa-service-heading">

              <div className="asa-panel-heading-icon">
                <Layers3 size={20} />
              </div>

              <div>
                <h2>Location Service Cards</h2>
                <p>
                  Add all the service-card information displayed
                  on your public website.
                </p>
              </div>

              <button
                type="button"
                className="asa-add-card-button"
                onClick={addCard}
              >
                <Plus size={17} />
                Add Card
              </button>

            </div>

            <div className="asa-card-form-list">

              {form.cards.map((card, index) => (
                <div className="asa-card-form" key={card.id}>

                  <div className="asa-card-form-header">

                    <div>
                      <span className="asa-card-number">
                        SERVICE CARD {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3>
                        {card.name || "New Service Card"}
                      </h3>
                    </div>

                    <button
                      type="button"
                      className="asa-remove-card"
                      onClick={() => removeCard(card.id)}
                      disabled={form.cards.length === 1}
                      title="Remove service card"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                  <div className="asa-form-grid">

                    <label className="asa-field">
                      <span>
                        Location / Area Name <b>*</b>
                      </span>

                      <input
                        type="text"
                        placeholder="e.g. Patia"
                        value={card.name}
                        onChange={(e) =>
                          updateCard(
                            card.id,
                            "name",
                            e.target.value
                          )
                        }
                        required
                      />
                    </label>

                    <label className="asa-field">
                      <span>
                        Pincode <b>*</b>
                      </span>

                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="e.g. 751024"
                        value={card.pincode}
                        onChange={(e) =>
                          updateCard(
                            card.id,
                            "pincode",
                            e.target.value.replace(/\D/g, "")
                          )
                        }
                        required
                      />
                    </label>

                    <label className="asa-field">
                      <span>
                        State <b>*</b>
                      </span>

                      <input
                        type="text"
                        placeholder="e.g. Odisha"
                        value={card.state}
                        onChange={(e) =>
                          updateCard(
                            card.id,
                            "state",
                            e.target.value
                          )
                        }
                        required
                      />
                    </label>

                    <label className="asa-field">
                      <span>
                        Inlet TDS <b>*</b>
                      </span>

                      <input
                        type="text"
                        placeholder="e.g. Check on inspection"
                        value={card.inletTds}
                        onChange={(e) =>
                          updateCard(
                            card.id,
                            "inletTds",
                            e.target.value
                          )
                        }
                        required
                      />
                    </label>

                    <label className="asa-field">
                      <span>
                        Response <b>*</b>
                      </span>

                      <input
                        type="text"
                        placeholder="e.g. Confirm availability"
                        value={card.response}
                        onChange={(e) =>
                          updateCard(
                            card.id,
                            "response",
                            e.target.value
                          )
                        }
                        required
                      />
                    </label>

                    <label className="asa-field">
                      <span>
                        Technicians <b>*</b>
                      </span>

                      <input
                        type="text"
                        placeholder="e.g. Contact us"
                        value={card.technicians}
                        onChange={(e) =>
                          updateCard(
                            card.id,
                            "technicians",
                            e.target.value
                          )
                        }
                        required
                      />
                    </label>

                    <label className="asa-field asa-full">
                      <span>Service Highlight / Badge Text</span>

                      <input
                        type="text"
                        placeholder="e.g. TDS test on inspection"
                        value={card.highlight}
                        onChange={(e) =>
                          updateCard(
                            card.id,
                            "highlight",
                            e.target.value
                          )
                        }
                      />
                    </label>

                    <label className="asa-field asa-full">
                      <span>Service Details</span>

                      <textarea
                        rows={3}
                        placeholder="Enter detailed service information for this location..."
                        value={card.details}
                        onChange={(e) =>
                          updateCard(
                            card.id,
                            "details",
                            e.target.value
                          )
                        }
                      />
                    </label>

                  </div>

                </div>
              ))}

            </div>

          </section>

          {/* FORM ACTIONS */}
          {message && (
            <div className="asa-message">
              {message}
            </div>
          )}

          <div className="asa-form-actions">

            <button
              type="button"
              className="asa-cancel-button"
              onClick={() => {
                resetForm();
                navigate("/admin/service-area/manage");
              }}
            >
              <X size={17} />
              Cancel
            </button>

            <button
              type="submit"
              className="asa-save-button"
            >
              <Save size={17} />
              {editingId
                ? "Update Service Area"
                : "Save Service Area"}
            </button>

          </div>

        </form>
      )}

      {/* MANAGE SERVICE AREAS */}
      {isManage && (
        <section className="asa-panel asa-manage-panel">

          <div className="asa-panel-heading asa-manage-heading">

            <div>
              <h2>Saved Service Areas</h2>
              <p>
                View and manage your service locations and cards.
              </p>
            </div>

            <div className="asa-search">
              <Search size={18} />

              <input
                type="search"
                placeholder="Search locations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

          </div>

          {filteredLocations.length > 0 ? (
            <div className="asa-location-list">

              {filteredLocations.map((item) => (
                <article
                  className="asa-location-card"
                  key={item.id}
                >

                  <div className="asa-location-top">

                    <div className="asa-location-title">
                      <span className="asa-location-icon">
                        <Building2 size={22} />
                      </span>

                      <div>
                        <h3>{item.city}</h3>

                        <p>
                          {item.region || "Service Location"}
                        </p>
                      </div>
                    </div>

                    <span className="asa-location-count">
                      {item.cards.length} Service Cards
                    </span>

                  </div>

                  {item.description && (
                    <p className="asa-location-description">
                      {item.description}
                    </p>
                  )}

                  <div className="asa-saved-cards">

                    {item.cards.map((card) => (
                      <div
                        className="asa-saved-card"
                        key={card.id}
                      >

                        <div className="asa-saved-card-head">
                          <h4>{card.name}</h4>

                          <span className="asa-state-badge">
                            {card.state}
                          </span>
                        </div>

                        <p className="asa-pincode">
                          <MapPin size={14} />
                          {card.pincode}
                        </p>

                        <div className="asa-saved-detail">
                          <span>
                            <Activity size={15} />
                            Inlet TDS
                          </span>
                          <strong>{card.inletTds}</strong>
                        </div>

                        <div className="asa-saved-detail">
                          <span>
                            <Clock3 size={15} />
                            Response
                          </span>
                          <strong>{card.response}</strong>
                        </div>

                        <div className="asa-saved-detail">
                          <span>
                            <Users size={15} />
                            Technicians
                          </span>
                          <strong>{card.technicians}</strong>
                        </div>

                        {card.highlight && (
                          <span className="asa-highlight">
                            <Activity size={14} />
                            {card.highlight}
                          </span>
                        )}

                        {card.details && (
                          <p className="asa-saved-description">
                            {card.details}
                          </p>
                        )}

                      </div>
                    ))}

                  </div>

                  <div className="asa-location-actions">

                    <button
                      type="button"
                      className="asa-edit-button"
                      onClick={() => editLocation(item)}
                    >
                      <Pencil size={16} />
                      Edit Location
                    </button>

                    <button
                      type="button"
                      className="asa-delete-button"
                      onClick={() => deleteLocation(item.id)}
                    >
                      <Trash2 size={16} />
                      Delete Location
                    </button>

                  </div>

                </article>
              ))}

            </div>
          ) : (
            <div className="asa-empty">

              <div className="asa-empty-icon">
                <MapPinned size={35} />
              </div>

              <h3>
                {search
                  ? "No Matching Locations"
                  : "No Service Areas Added"}
              </h3>

              <p>
                {search
                  ? "Try searching with a different location name."
                  : "Start by adding your first service location and its service cards."}
              </p>

              {!search && (
                <button
                  type="button"
                  className="asa-add-button"
                  onClick={() =>
                    navigate("/admin/service-area/add")
                  }
                >
                  <Plus size={17} />
                  Add First Service Area
                </button>
              )}

            </div>
          )}

        </section>
      )}

    </div>
  );
};

export default AddServiceArea;