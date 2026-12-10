import CrudPage from "../CrudPage";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

const FILTERS = [{ options: [
  { value: "all", label: "All" }, { value: "published", label: "Published" },
  { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }, { value: "trash", label: "Trash" },
]}];
const REC_OPTS = [
  { value: "none", label: "One-time" }, { value: "first_sunday_monthly", label: "Monthly (1st Sunday)" },
  { value: "last_friday_monthly", label: "Monthly (Last Friday)" }, { value: "yearly_december", label: "Yearly (December)" },
  { value: "yearly_january", label: "Yearly (January)" },
];

export default function Events() {
  return (
    <CrudPage config={{
      title: "Events", entity: "Event", filters: FILTERS,
      list: api.listEvents, save: api.saveEvent, remove: api.deleteEvent, restore: api.restoreEvent,
      searchKeys: ["title", "location"],
      defaultNewRow: () => ({ slug: "", title: "", subtitle: "", description: "", image: "", start_time: "", location: "", category: "Church", recurrence: "none", featured: false, status: "draft" }),
      columns: [{ key: "title", label: "Title" }, { key: "location", label: "Location" }, { key: "recurrence", label: "Recurrence" }],
      renderForm: ({ row, setRow, onSave, onCancel, saving, onUploadingChange }) => (
        <div className="admin-card admin-form">
          <FormFields.Text label="Title" value={row.title} onChange={(v) => setRow({ ...row, title: v, slug: row.slug || v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") })} required />
          <FormFields.Text label="Slug" value={row.slug} onChange={(v) => setRow({ ...row, slug: v })} required />
          <FormFields.Text label="Subtitle" value={row.subtitle} onChange={(v) => setRow({ ...row, subtitle: v })} />
          <FormFields.Text label="Description" value={row.description} onChange={(v) => setRow({ ...row, description: v })} textarea />
          <FormFields.Image label="Event image" value={row.image} folder="events" onChange={(v) => setRow((current) => ({ ...current, image: v }))} onUploadingChange={onUploadingChange} />
          <FormFields.Text label="Time" value={row.start_time} onChange={(v) => setRow({ ...row, start_time: v })} />
          <FormFields.Text label="Location" value={row.location} onChange={(v) => setRow({ ...row, location: v })} />
          <FormFields.Text label="Category" value={row.category} onChange={(v) => setRow({ ...row, category: v })} />
          <FormFields.Text label="Registration URL" value={row.registration_url} onChange={(v) => setRow({ ...row, registration_url: v })} />
          <FormFields.Select label="Recurrence" value={row.recurrence} onChange={(v) => setRow({ ...row, recurrence: v })} options={REC_OPTS} />
          <FormFields.Select label="Status" value={row.status} onChange={(v) => setRow({ ...row, status: v })} options={[{value:"draft",label:"Draft"},{value:"published",label:"Published"},{value:"scheduled",label:"Scheduled"},{value:"archived",label:"Archived"}]} />
          <FormFields.Checkbox label="Featured" checked={row.featured} onChange={(v) => setRow({ ...row, featured: v })} />
          <FormFields.Actions onSave={() => onSave(row)} onCancel={onCancel} saving={saving} />
        </div>
      ),
    }} />
  );
}
