export function StatusBadge({ status }) { return <span className={`admin-badge admin-badge-${status}`}>{status}</span>; }

export function RowActions({ row, status, config, onEdit, onDelete, onRestore, onToggle }) {
  if (row.deleted_at) return (<><button className="admin-btn admin-btn-sm" onClick={() => onRestore(row)}>Restore</button><button className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => onDelete(row, true)}>Delete</button></>);
  return (<><button className="admin-btn admin-btn-sm" onClick={() => onEdit(row)}>Edit</button>{config.allowTogglePublish && <button className="admin-btn admin-btn-sm" onClick={() => onToggle(row)}>{(config.toggleMap ? config.toggleMap[status] : "") || (status === "published" ? "Unpublish" : "Publish")}</button>}<button className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => onDelete(row, false)}>Trash</button></>);
}