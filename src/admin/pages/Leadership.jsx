import CrudPage from "../CrudPage";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

export default function Leadership() {
  return (
    <CrudPage config={{
      title: "Leadership", entity: "Leader",
      list: api.listLeadership, save: api.saveLeader, remove: api.deleteLeader, restore: api.restoreLeader,
      statusField: "active",
      toggleMap: { true: false, false: true },
      getStatus: (r) => (r.active ? "active" : "inactive"),
      searchKeys: ["name", "role"],
      defaultNewRow: () => ({ name: "", role: "", bio: "", image: "", socials: {}, sort: 99, active: true }),
      columns: [{ key: "name", label: "Name" }, { key: "role", label: "Role" }],
      renderForm: ({ row, setRow, onSave, onCancel, saving, onUploadingChange }) => (
        <div className="admin-card admin-form">
          <FormFields.Text label="Name" value={row.name} onChange={(v) => setRow({ ...row, name: v })} required />
          <FormFields.Text label="Role" value={row.role} onChange={(v) => setRow({ ...row, role: v })} />
          <FormFields.Text label="Biography" value={row.bio} onChange={(v) => setRow({ ...row, bio: v })} textarea />
          <FormFields.Image label="Leader image" value={row.image} folder="leadership" onChange={(v) => setRow((current) => ({ ...current, image: v }))} onUploadingChange={onUploadingChange} />
          <FormFields.Number label="Sort order" value={row.sort} onChange={(v) => setRow({ ...row, sort: Number(v) })} />
          <FormFields.Checkbox label="Active" checked={row.active} onChange={(v) => setRow({ ...row, active: v })} />
          <FormFields.Actions onSave={() => onSave(row)} onCancel={onCancel} saving={saving} />
        </div>
      ),
    }} />
  );
}
