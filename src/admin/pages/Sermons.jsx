import CrudPage from "../CrudPage";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

const FILTERS = [{ options: [
  { value: "all", label: "All" }, { value: "published", label: "Published" },
  { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }, { value: "trash", label: "Trash" },
]}];

export default function Sermons() {
  return (
    <CrudPage config={{
      title: "Sermons", entity: "Sermon", filters: FILTERS,
      list: api.listSermons, save: api.saveSermon, remove: api.deleteSermon, restore: api.restoreSermon,
      searchKeys: ["title", "speaker"],
      defaultNewRow: () => ({ slug: "", title: "", speaker: "Bishop David Oyedepo", category: "Faith", description: "", image: "", duration: "Watch on YouTube", youtube_url: "", youtube_id: "", status: "draft" }),
      columns: [{ key: "title", label: "Title" }, { key: "speaker", label: "Speaker" }, { key: "category", label: "Category" }],
      renderForm: ({ row, setRow, onSave, onCancel, saving, onUploadingChange }) => (
        <div className="admin-card admin-form">
          <FormFields.Text label="Title" value={row.title} onChange={(v) => setRow({ ...row, title: v, slug: row.slug || v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") })} required />
          <FormFields.Text label="Slug" value={row.slug} onChange={(v) => setRow({ ...row, slug: v })} required />
          <FormFields.Text label="Speaker" value={row.speaker} onChange={(v) => setRow({ ...row, speaker: v })} />
          <FormFields.Text label="Category" value={row.category} onChange={(v) => setRow({ ...row, category: v })} />
          <FormFields.Text label="Description" value={row.description} onChange={(v) => setRow({ ...row, description: v })} textarea />
          <FormFields.Image label="Sermon image" value={row.image} folder="sermons" onChange={(v) => setRow((current) => ({ ...current, image: v }))} onUploadingChange={onUploadingChange} />
          <FormFields.Text label="YouTube URL" value={row.youtube_url} onChange={(v) => setRow({ ...row, youtube_url: v, youtube_id: (v.match(/(?:v=|\.be\/)([\w-]+)/)||[])[1] || row.youtube_id })} />
          <FormFields.Text label="Video ID" value={row.youtube_id} onChange={(v) => setRow({ ...row, youtube_id: v })} />
          <FormFields.Text label="Audio URL" value={row.audio_url} onChange={(v) => setRow({ ...row, audio_url: v })} />
          <FormFields.Text label="Duration" value={row.duration} onChange={(v) => setRow({ ...row, duration: v })} />
          <FormFields.Select label="Status" value={row.status} onChange={(v) => setRow({ ...row, status: v })} options={[{value:"draft",label:"Draft"},{value:"published",label:"Published"},{value:"scheduled",label:"Scheduled"},{value:"archived",label:"Archived"}]} />
          <FormFields.Checkbox label="Featured" checked={row.featured} onChange={(v) => setRow({ ...row, featured: v })} />
          <FormFields.Actions onSave={() => onSave(row)} onCancel={onCancel} saving={saving} />
        </div>
      ),
    }} />
  );
}
