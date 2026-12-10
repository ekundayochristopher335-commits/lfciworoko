import { useEffect, useState } from "react";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

export default function Navigation() {
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => { try { setRows(await api.listNavItems()); } catch {} };
  useEffect(() => { load(); }, []);

  const save = async (data) => { const { error } = await api.saveNavItem(data); if (error) { setMsg("Error: " + error); return; } setMsg("Saved."); setEditing(null); await load(); };
  const remove = async (id, isSystem) => { if (isSystem) { alert("System navigation items cannot be deleted."); return; } if (!confirm("Remove?")) return; await api.deleteNavItem(id); await load(); };

  if (editing) {
    return (<div className="admin-page"><div className="admin-page-header"><button className="admin-btn" onClick={() => setEditing(null)}>← Back</button><h1>Edit Nav Item</h1></div>
      <div className="admin-card admin-form">
        {msg && <div className="admin-alert admin-alert-success">{msg}</div>}
        <FormFields.Text label="Label" value={editing.label} onChange={(v) => setEditing({ ...editing, label: v })} />
        <FormFields.Text label="Path (e.g. /about)" value={editing.path} onChange={(v) => setEditing({ ...editing, path: v })} />
        <FormFields.Number label="Sort order" value={editing.sort} onChange={(v) => setEditing({ ...editing, sort: Number(v) })} />
        <FormFields.Checkbox label="Enabled" checked={editing.enabled} onChange={(v) => setEditing({ ...editing, enabled: v })} />
        {editing.is_system && <p className="admin-note">This is a system navigation item and cannot be deleted.</p>}
        <FormFields.Actions onSave={() => save(editing)} onCancel={() => setEditing(null)} saving={false} />
      </div></div>);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Navigation</h1><button className="admin-btn admin-btn-primary" onClick={() => setEditing({ label: "", path: "/", sort: 99, enabled: true, is_system: false })}>+ Add Item</button></div>
      {rows.length === 0 ? <div className="admin-card admin-empty">No navigation items.</div> : (
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Label</th><th>Path</th><th>Order</th><th>Enabled</th><th>Actions</th></tr></thead><tbody>
          {rows.map((r) => (<tr key={r.id}><td data-label="Label"><strong>{r.label}</strong>{r.is_system && <span className="admin-badge" style={{marginLeft:8}}>system</span>}</td><td data-label="Path">{r.path}</td><td data-label="Order">{r.sort}</td><td data-label="Enabled">{r.enabled ? "Yes" : "No"}</td><td data-label="Actions" className="admin-row-actions"><button className="admin-btn admin-btn-sm" onClick={() => setEditing(r)}>Edit</button>{!r.is_system && <button className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => remove(r.id, r.is_system)}>Remove</button>}</td></tr>))}
        </tbody></table></div>
      )}
    </div>
  );
}
