import CrudPage from "../CrudPage";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

const STATUS_FILTERS = [{ options: [
  { value: "all", label: "All" }, { value: "trash", label: "Trash" },
]}];

export default function Services() {
  return (
    <CrudPage config={{
      title: "Services", entity: "Service", filters: STATUS_FILTERS,
      list: (f) => api.listServices(f === "trash" ? "trash" : "all"),
      save: api.saveService, remove: api.deleteService, restore: api.restoreService,
      allowTogglePublish: true, statusField: "published", toggleMap: { true: false, false: true }, getStatus: (r) => (r.published ? "published" : "draft"),
      searchKeys: ["name", "title"],
      defaultNewRow: () => ({ name: "", title: "", day: "", times: [], location: "", icon: "sun", highlight: false, sort: 99, published: true }),
      columns: [
        { key: "name", label: "Day" }, { key: "title", label: "Title" },
        { key: "times", label: "Times", render: (v) => (v || []).join(" · ") },
        { key: "location", label: "Location" },
      ],
      renderForm: ({ row, setRow, onSave, onCancel, saving }) => (
        <div className="admin-card admin-form">
          <FormFields.Text label="Day (e.g. Sunday)" value={row.name} onChange={(v) => setRow({ ...row, name: v })} required />
          <FormFields.Text label="Title (e.g. Covenant Day of Open Doors)" value={row.title} onChange={(v) => setRow({ ...row, title: v })} />
          <FormFields.Text label="Times (one per line)" value={(row.times || []).join("\n")} onChange={(v) => setRow({ ...row, times: v.split("\n").filter(Boolean) })} textarea />
          <FormFields.Text label="Location" value={row.location} onChange={(v) => setRow({ ...row, location: v })} />
          <FormFields.Text label="Icon" value={row.icon} onChange={(v) => setRow({ ...row, icon: v })} />
          <FormFields.Number label="Sort order" value={row.sort} onChange={(v) => setRow({ ...row, sort: Number(v) })} />
          <FormFields.Checkbox label="Highlight" checked={row.highlight} onChange={(v) => setRow({ ...row, highlight: v })} />
          <FormFields.Actions onSave={() => onSave(row)} onCancel={onCancel} saving={saving} />
        </div>
      ),
    }} />
  );
}