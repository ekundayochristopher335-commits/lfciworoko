import { useEffect, useState } from "react";
import * as api from "../../lib/admin";
import { useAdminAuth } from "../AdminAuth";

const ROLES = [{ value: "super_admin", label: "Super Admin" }, { value: "content_admin", label: "Content Admin" }, { value: "communication_admin", label: "Communication Admin" }, { value: "viewer", label: "Viewer" }];

export default function Users() {
  const { role: myRole } = useAdminAuth();
  const [rows, setRows] = useState([]);
  const [msg, setMsg] = useState("");
  const isSuper = myRole === "super_admin";

  const load = async () => { try { setRows(await api.listUsers()); } catch (e) { setMsg(e.message); } };
  useEffect(() => { if (isSuper) load(); }, [isSuper]);

  const changeRole = async (id, newRole) => { const { error } = await api.updateUserRole(id, newRole); setMsg(error ? "Error: " + error : "Role updated."); await load(); };

  if (!isSuper) return <div className="admin-page"><div className="admin-card admin-empty">Only Super Admins can manage users.</div></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Admin Users</h1></div>
      {msg && <div className={`admin-alert ${msg.startsWith("Error") ? "admin-alert-error" : "admin-alert-success"}`}>{msg}</div>}
      <p className="admin-note">To create a new administrator, add the user in your Supabase project's Authentication dashboard, then assign their role here.</p>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Role</th><th>Status</th><th>Change Role</th></tr></thead><tbody>
        {rows.map((r) => (
          <tr key={r.id}><td data-label="Name">{r.full_name || "—"}</td><td data-label="Role"><span className="admin-badge">{r.role}</span></td><td data-label="Status">{r.is_active ? "Active" : "Inactive"}</td>
            <td data-label="Change Role"><select value={r.role} onChange={(e) => changeRole(r.id, e.target.value)}>{ROLES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></td>
          </tr>
        ))}
      </tbody></table></div>
    </div>
  );
}
