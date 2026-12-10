import { useEffect, useState } from "react";
import * as api from "../../lib/admin";

const FILTERS = [{ options: [
  { value: "all", label: "All" }, { value: "new", label: "New" },
  { value: "read", label: "Read" }, { value: "prayed_for", label: "Prayed For" }, { value: "archived", label: "Archived" },
]}];

export default function Prayer() {
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const load = async () => { setLoading(true); try { setRows(await api.listPrayerRequests(filter)); } catch {} setLoading(false); };
  useEffect(() => { load(); }, [filter]);
  const setStatus = async (id, status) => { await api.updatePrayerStatus(id, status); await load(); };

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Pray Requests</h1></div>
      <div className="admin-toolbar"><div className="admin-filters">{FILTERS[0].options.map((o) => <button key={o.value} className={`admin-chip ${filter === o.value ? "active" : ""}`} onClick={() => setFilter(o.value)}>{o.label}</button>)}</div></div>
      {loading ? <div className="admin-loading">Loading…</div> : rows.length === 0 ? <div className="admin-card admin-empty">No prayer requests.</div> : (
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>From</th><th>Request</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td data-label="From"><strong>{r.name || "Anonymous"}</strong><br /><small>{r.contact}</small></td>
              <td data-label="Request">{r.request}</td>
              <td data-label="Date"><small>{new Date(r.created_at).toLocaleString()}</small></td>
              <td data-label="Status"><span className={`admin-badge admin-badge-${r.status}`}>{r.status.replace("_", " ")}</span></td>
              <td data-label="Actions" className="admin-row-actions">
                {r.status === "new" && <button className="admin-btn admin-btn-sm" onClick={() => setStatus(r.id, "read")}>Read</button>}
                {(r.status === "new" || r.status === "read") && <button className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => setStatus(r.id, "prayed_for")}>Prayed For</button>}
                <button className="admin-btn admin-btn-sm" onClick={() => setStatus(r.id, "archived")}>Archive</button>
              </td>
            </tr>
          ))}
        </tbody></table></div>
      )}
    </div>
  );
}
