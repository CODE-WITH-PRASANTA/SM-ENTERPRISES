import React, { useState } from "react";
import { Phone, Mail, Trash2, Search, Ban, CircleCheck } from "lucide-react";
import "./Users.css";

// Dummy data: API connect hone ke baad hata dena
const DUMMY_USERS = [
  { id: 1, name: "Rakesh Sahoo", phone: "9000000001", email: "rakesh@example.com", city: "Bhubaneswar", joined: "2026-12-20", orders: 3, status: "Active" },
  { id: 2, name: "Priya Das", phone: "9000000002", email: "priya@example.com", city: "Cuttack", joined: "2026-11-14", orders: 1, status: "Active" },
  { id: 3, name: "Amit Kumar", phone: "9000000003", email: "amit@example.com", city: "Ranchi", joined: "2026-10-02", orders: 0, status: "Blocked" },
];

const STATUSES = ["Active", "Blocked"];
const HEADINGS = ["User", "City", "Joined", "Orders", "Status", "Actions"];

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function Users({ data = DUMMY_USERS }) {
  const [users, setUsers] = useState(data);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const q = search.trim().toLowerCase();
  const list = users.filter(
    (u) =>
      (filter === "All" || u.status === filter) &&
      [u.name, u.phone, u.email, u.city].join(" ").toLowerCase().includes(q)
  );

  const toggleStatus = (user) => {
    const next = user.status === "Active" ? "Blocked" : "Active";
    if (window.confirm(`Change ${user.name} to ${next}?`)) {
      setUsers((all) => all.map((u) => (u.id === user.id ? { ...u, status: next } : u)));
    }
  };

  const remove = (user) => {
    if (window.confirm(`Delete ${user.name}?`)) {
      setUsers((all) => all.filter((u) => u.id !== user.id));
    }
  };

  return (
    <div className="usr-page">
      <header className="usr-header">
        <h1>Users</h1>
        <p>Customers registered on the SM Enterprise website.</p>
      </header>

      <div className="usr-stats">
        {["All", ...STATUSES].map((s) => (
          <button type="button" key={s} aria-pressed={filter === s}
            className={`usr-stat ${filter === s ? "active" : ""}`} onClick={() => setFilter(s)}>
            <strong>{s === "All" ? users.length : users.filter((u) => u.status === s).length}</strong>
            {s}
          </button>
        ))}
      </div>

      <section className="usr-card">
        <label className="usr-search">
          <Search size={18} />
          <input type="search" aria-label="Search users" placeholder="Search name, phone, email or city"
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>

        <table className="usr-table">
          <thead>
            <tr>{HEADINGS.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.id}>
                <td className="usr-wide">
                  <div className="usr-person">
                    <span className="usr-avatar">{u.name.charAt(0)}</span>
                    <div>
                      <strong>{u.name}</strong>
                      <span>+91 {u.phone}</span>
                      <span>{u.email}</span>
                    </div>
                  </div>
                </td>
                <td data-label="City">{u.city}</td>
                <td data-label="Joined">{formatDate(u.joined)}</td>
                <td data-label="Orders">{u.orders}</td>
                <td data-label="Status">
                  <span className={`usr-badge ${u.status.toLowerCase()}`}>{u.status}</span>
                </td>
                <td className="usr-wide">
                  <div className="usr-actions">
                    <a href={`tel:+91${u.phone}`} aria-label={`Call ${u.name}`} title="Call">
                      <Phone size={17} />
                    </a>
                    <a href={`mailto:${u.email}`} aria-label={`Email ${u.name}`} title="Email">
                      <Mail size={17} />
                    </a>
                    <button type="button" onClick={() => toggleStatus(u)}
                      aria-label={`${u.status === "Active" ? "Block" : "Unblock"} ${u.name}`}
                      title={u.status === "Active" ? "Block" : "Unblock"}>
                      {u.status === "Active" ? <Ban size={17} /> : <CircleCheck size={17} />}
                    </button>
                    <button type="button" className="danger" onClick={() => remove(u)}
                      aria-label={`Delete ${u.name}`} title="Delete">
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {list.length === 0 && <p className="usr-empty">No users found.</p>}
      </section>
    </div>
  );
}