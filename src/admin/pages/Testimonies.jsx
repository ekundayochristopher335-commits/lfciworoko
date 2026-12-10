import CrudPage from "../CrudPage";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

const FILTERS = [{ options: [
  { value: "all", label: "All" }, { value: "published", label: "Published" },
  { value: "pending", label: "Pending" }, { value: "draft", label: "Draft" },
  { value: "archived", label: "Archived" }, { value: "trash", label: "Trash" },
]}];

export default function Testimonies() {
  return (
    <CrudPage config={{
      title: "Testimonies", entity: "Testimony", filters: FILTERS,
      list: api.listTestimonies, save: api.saveTestimony, remove: api.deleteTestimony, restore: api.restoreTestimony,
      searchKeys: ["name", "text"],
      defaultNewRow: () => ({ name: "", role: "", text: "", image: "", category: "General", featured: false, status: "draft" }),
      columns: [{ key: "name", label: "Name" }, { key: "role", label: "Role" }, { key: "text", label: "Preview", render: (v) => (v || "").slice(0, 60) + "…" }],
      renderForm: ({ row, setRow, onSave, onCancel, saving, onUploadingChange }) => (
        <div className="admin-card admin-form">
          <FormFields.Text label="Name" value={row.name} onChange={(v) => setRow({ ...row, name: v })} required />
          <FormFields.Text label="Role / Title" value={row.role} onChange={(v) => setRow({ ...row, role: v })} />
          <FormFields.Text label="Testimony" value={row.text} onChange={(v) => setRow({ ...row, text: v })} textarea required />
          <FormFields.Image label="Testimony image" value={row.image} folder="testimonies" onChange={(v) => setRow((current) => ({ ...current, image: v }))} onUploadingChange={onUploadingChange} />
          <FormFields.Text label="Category" value={row.category} onChange={(v) => setRow({ ...row, category: v })} />
          <FormFields.Select label="Status" value={row.status} onChange={(v) => setRow({ ...row, status: v })} options={[{value:"draft",label:"Draft"},{value:"pending",label:"Pending"},{value:"published",label:"Published"},{value:"archived",label:"Archived"}]} />
          <FormFields.Checkbox label="Featured" checked={row.featured} onChange={(v) => setRow({ ...row, featured: v })} />
          <FormFields.Actions onSave={() => onSave(row)} onCancel={onCancel} saving={saving} />
        </div>
      ),
    }} />
  );
}
