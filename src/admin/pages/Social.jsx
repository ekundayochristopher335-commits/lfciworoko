import { useEffect, useState } from "react";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

export default function Social() {
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => { try { setRows(await api.listSocialLinks()); } catch {} };
  useEffect(() => { load(); }, []);

  const save = async (data) => { const { error } = await api.saveSocialLink(data); if (error) { setMsg("Error: " + error); return; } setMsg("Saved."); setEditing(null); await load(); };
  const remove = async (id) => { if (!confirm("Remove this link?")) return; await api.deleteSocialLink(id); await load(); };

  if (editing) {
    return (<div className="admin-page"><div className="admin-page-header"><button className="admin-btn" onClick={() => setEditing(null)}>← Back</button><h1>Edit Social Link</h1></div>
      <div className="admin-card admin-form">
        {msg && <div className="admin-alert admin-alert-success">{msg}</div>}
        <FormFields.Text label="Platform" value={editing.platform} onChange={(v) => setEditing({ ...editing, platform: v })} />
        <FormFields.Text label="URL" value={editing.url} onChange={(v) => setEditing({ ...editing, url: v })} />
        <FormFields.Text label="Icon (e.g. instagram, youtube)" value={editing.icon} onChange={(v) => setEditing({ ...editing, icon: v })} />
        <FormFields.Number label="Sort order" value={editing.sort} onChange={(v) => setEditing({ ...editing, sort: Number(v) })} />
        <FormFields.Checkbox label="Visible" checked={editing.visible} onChange={(v) => setEditing({ ...editing, visible: v })} />
        <FormFields.Actions onSave={() => save(editing)} onCancel={() => setEditing(null)} saving={false} />
      </div></div>);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Social Media</h1><button className="admin-btn admin-btn-primary" onClick={() => setEditing({ platform: "", url: "", icon: "", sort: 99, visible: true })}>+ Add Link</button></div>
      {rows.length === 0 ? <div className="admin-card admin-empty">No social links.</div> : (
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Platform</th><th>URL</th><th>Icon</th><th>Visible</th><th>Actions</th></tr></thead><tbody>
          {rows.map((r) => (<tr key={r.id}><td data-label="Platform"><strong>{r.platform}</strong></td><td data-label="URL"><small>{r.url}</small></td><td data-label="Icon">{r.icon}</td><td data-label="Visible">{r.visible ? "Yes" : "No"}</td><td data-label="Actions" className="admin-row-actions"><button className="admin-btn admin-btn-sm" onClick={() => setEditing(r)}>Edit</button><button className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => remove(r.id)}>Remove</button></td></tr>))}
        </tbody></table></div>
      )}
    </div>
  );
}
