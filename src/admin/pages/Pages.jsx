import { useEffect, useState } from "react";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

export default function Pages() {
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);
  const [bodyText, setBodyText] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => { try { setRows(await api.listSiteContent()); } catch {} };
  useEffect(() => { load(); }, []);

  const save = async () => {
    let body;
    try { body = JSON.parse(bodyText); } catch { setMsg("Error: Content must be valid JSON."); return; }
    if (!body || Array.isArray(body) || typeof body !== "object") { setMsg("Error: Content must be a JSON object."); return; }
    const { key, title } = editing;
    const { error } = await api.saveSiteContent({ key, title, body });
    if (error) { setMsg("Error: " + error); return; }
    setMsg("Page saved."); setEditing(null); await load();
  };

  if (editing) {
    return (<div className="admin-page"><div className="admin-page-header"><button className="admin-btn" onClick={() => setEditing(null)}>← Back</button><h1>Edit: {editing.title || editing.key}</h1></div>
      <div className="admin-card admin-form">
        {msg && <div className={`admin-alert ${msg.startsWith("Error") ? "admin-alert-error" : "admin-alert-success"}`}>{msg}</div>}
        <FormFields.Text label="Key" value={editing.key} onChange={() => {}} />
        <FormFields.Text label="Title" value={editing.title} onChange={(v) => setEditing({ ...editing, title: v })} />
        <FormFields.Text label="Content (JSON)" value={bodyText} onChange={setBodyText} textarea />
        <p className="admin-note">Edit the JSON content for this page. Changes appear on the public site immediately after saving.</p>
        <FormFields.Actions onSave={save} onCancel={() => setEditing(null)} saving={false} />
      </div></div>);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Page Content</h1></div>
      <p className="admin-note">Edit the editable content blocks for About, Alumni, and Giving pages.</p>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Key</th><th>Title</th><th>Actions</th></tr></thead><tbody>
        {rows.map((r) => (<tr key={r.key}><td data-label="Key"><code>{r.key}</code></td><td data-label="Title">{r.title}</td><td data-label="Actions" className="admin-row-actions"><button className="admin-btn admin-btn-sm" onClick={() => { setBodyText(JSON.stringify(r.body || {}, null, 2)); setMsg(""); setEditing(r); }}>Edit</button></td></tr>))}
      </tbody></table></div>
    </div>
  );
}
