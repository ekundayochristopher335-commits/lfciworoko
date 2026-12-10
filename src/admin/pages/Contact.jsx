import { useEffect, useState } from "react";
import * as api from "../../lib/admin";

const FILTERS = [{ options: [
  { value: "all", label: "All" }, { value: "new", label: "New" },
  { value: "read", label: "Read" }, { value: "responded", label: "Responded" }, { value: "archived", label: "Archived" },
]}];

export default function Contact() {
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const load = async () => { setLoading(true); try { setRows(await api.listContactMessages(filter)); } catch {} setLoading(false); };
  useEffect(() => { load(); }, [filter]);

  const setStatus = async (id, status) => { await api.updateContactStatus(id, status); await load(); };

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Contact Messages</h1></div>
      <div className="admin-toolbar"><div className="admin-filters">{FILTERS[0].options.map((o) => <button key={o.value} className={`admin-chip ${filter === o.value ? "active" : ""}`} onClick={() => setFilter(o.value)}>{o.label}</button>)}</div></div>
      {loading ? <div className="admin-loading">Loading…</div> : rows.length === 0 ? <div className="admin-card admin-empty">No messages.</div> : (
        <div className="admin-table-wrap">
          <table className="admin-table"><thead><tr><th>From</th><th>Subject</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>
            {rows.map((m) => (
              <tr key={m.id}>
                <td data-label="From"><strong>{m.name}</strong><br /><small>{m.email}{m.phone ? ` · ${m.phone}` : ""}</small></td>
                <td data-label="Subject">{m.subject || "(no subject)"}<br /><small>{(m.message || "").slice(0, 80)}</small></td>
                <td data-label="Date"><small>{new Date(m.created_at).toLocaleString()}</small></td>
                <td data-label="Status"><span className={`admin-badge admin-badge-${m.status}`}>{m.status}</span></td>
                <td data-label="Actions" className="admin-row-actions">
                  {m.status === "new" && <button className="admin-btn admin-btn-sm" onClick={() => setStatus(m.id, "read")}>Mark read</button>}
                  {m.status === "read" && <button className="admin-btn admin-btn-sm" onClick={() => setStatus(m.id, "responded")}>Responded</button>}
                  <button className="admin-btn admin-btn-sm" onClick={() => setStatus(m.id, "archived")}>Archive</button>
                </td>
              </tr>
            ))}
          </tbody></table>
        </div>
      )}
    </div>
  );
}
