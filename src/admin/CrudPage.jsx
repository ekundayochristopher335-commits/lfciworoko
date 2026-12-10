import { useEffect, useState, useCallback, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { StatusBadge, RowActions } from "./ui-helpers";

export default function CrudPage({ config }) {
  const configRef = useRef(config);
  configRef.current = config;
  const [searchParams, setSearchParams] = useSearchParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => { setLoading(true); try { setRows(await configRef.current.list(filter)); } catch (error) { setRows([]); setMsg(`Error: ${error.message}`); } setLoading(false); }, [filter]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { const edit = searchParams.get("edit"); const n = searchParams.get("new"); if (n) setEditing("new"); else if (edit) { const r = rows.find((x) => x.id === edit); if (r) setEditing(r); } }, [searchParams, rows]);

  const closeForm = () => { setEditing(null); setMsg(""); const p = new URLSearchParams(searchParams); p.delete("edit"); p.delete("new"); setSearchParams(p); };
  const startNew = () => { setEditing("new"); setSearchParams({ ...Object.fromEntries(searchParams), new: "1" }); };
  const openEdit = (row) => { setEditing(row); setSearchParams({ ...Object.fromEntries(searchParams), edit: row.id }); };
  const flash = async (error, ok) => { if (error) { setMsg("Error: " + error); return; } setMsg(ok); setEditing(null); const p = new URLSearchParams(searchParams); p.delete("edit"); p.delete("new"); setSearchParams(p); await load(); };

  const handleSave = async (d) => { if (uploading || saving) return; setSaving(true); setMsg(""); const { error } = await config.save(d); setSaving(false); await flash(error, `${config.entity} saved.`); };
  const handleDelete = async (row, hard) => { if (!confirm(hard ? "Permanently delete? This cannot be undone." : "Move to trash?")) return; const { error } = await config.remove(row.id, hard); if (!error) await load(); else setMsg("Error: " + error); };
  const handleRestore = async (row) => { const { error } = await config.restore(row.id); if (!error) await load(); };
  const togglePublish = async (row) => { const field = config.statusField || "status"; const cur = row[field]; const next = config.toggleMap ? config.toggleMap[cur] : (cur === "published" ? "draft" : "published"); const { error } = await config.save({ ...row, [field]: next }); if (!error) await load(); };
  const getStatus = (row) => config.getStatus ? config.getStatus(row) : (row.status || (row.published ? "published" : "draft"));

  const q = search.toLowerCase();
  const filtered = q ? rows.filter((r) => config.searchKeys.some((k) => (r[k] || "").toLowerCase().includes(q))) : rows;

  if (editing) {
    return (<div className="admin-page"><div className="admin-page-header"><button className="admin-btn" onClick={closeForm}>← Back</button><h1>{editing === "new" ? `New ${config.entity}` : `Edit ${config.entity}`}</h1></div>
      {msg && <div className={`admin-alert ${msg.startsWith("Error") ? "admin-alert-error" : "admin-alert-success"}`}>{msg}</div>}
      {config.renderForm({ row: editing === "new" ? config.defaultNewRow() : editing, setRow: (fn) => setEditing((prev) => (typeof fn === "function" ? fn(prev === "new" ? config.defaultNewRow() : prev) : fn)), onSave: handleSave, onCancel: closeForm, saving: saving || uploading, onUploadingChange: setUploading })}</div>);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>{config.title}</h1><button className="admin-btn admin-btn-primary" onClick={startNew}>+ New {config.entity}</button></div>
      <div className="admin-toolbar">
        {config.filters && <div className="admin-filters">{config.filters.map((f) => f.options.map((opt) => <button key={opt.value} className={`admin-chip ${filter === opt.value ? "active" : ""}`} onClick={() => setFilter(opt.value)}>{opt.label}</button>))}</div>}
        <input className="admin-search" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {msg && <div className={`admin-alert ${msg.startsWith("Error") ? "admin-alert-error" : "admin-alert-success"}`}>{msg}</div>}
      {loading ? <div className="admin-loading">Loading…</div> : filtered.length === 0 ? <div className="admin-card admin-empty">No {config.title.toLowerCase()} found.</div> : (
        <div className="admin-table-wrap"><table className="admin-table"><thead><tr>{config.columns.map((c) => <th key={c.key}>{c.label}</th>)}<th>Status</th><th style={{ width: 220 }}></th></tr></thead><tbody>
          {filtered.map((row) => { const status = getStatus(row); return (
            <tr key={row.id} className={row.deleted_at ? "admin-row-deleted" : ""}>
              {config.columns.map((c) => <td key={c.key} data-label={c.label}>{c.render ? c.render(row[c.key], row) : row[c.key] || "—"}</td>)}
              <td data-label="Status"><StatusBadge status={status} /></td>
              <td data-label="Actions" className="admin-row-actions"><RowActions row={row} status={status} config={config} onEdit={openEdit} onDelete={handleDelete} onRestore={handleRestore} onToggle={togglePublish} /></td>
            </tr>); })}
        </tbody></table></div>
      )}
    </div>
  );
}
