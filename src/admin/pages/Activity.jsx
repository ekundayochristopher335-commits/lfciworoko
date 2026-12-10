import { useEffect, useState } from "react";
import * as api from "../../lib/admin";

export default function Activity() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { setRows(await api.listActivity(100)); } catch {} setLoading(false); })(); }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Activity Log</h1></div>
      {loading ? <div className="admin-loading">Loading…</div> : rows.length === 0 ? <div className="admin-card admin-empty">No activity yet.</div> : (
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>User</th><th>Action</th><th>Content</th><th>Date</th></tr></thead><tbody>
          {rows.map((a) => (<tr key={a.id}><td data-label="User">{a.user_name}</td><td data-label="Action">{a.action} {a.subject_type}</td><td data-label="Content">{a.subject_title || "—"}</td><td data-label="Date"><small>{new Date(a.created_at).toLocaleString()}</small></td></tr>))}
        </tbody></table></div>
      )}
    </div>
  );
}
