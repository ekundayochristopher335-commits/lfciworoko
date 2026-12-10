import CrudPage from "../CrudPage";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

export default function Ministries() {
  return (
    <CrudPage config={{
      title: "Ministries", entity: "Ministry",
      list: api.listMinistries, save: api.saveMinistry, remove: api.deleteMinistry, restore: api.restoreMinistry,
      allowTogglePublish: true, statusField: "published", toggleMap: { true: false, false: true }, getStatus: (r) => (r.published ? "published" : "draft"),
      searchKeys: ["title", "leader"],
      defaultNewRow: () => ({ title: "", subtitle: "", icon: "", description: "", image: "", leader: "", meeting_day: "", meeting_time: "", location: "", sort: 99, published: true }),
      columns: [{ key: "title", label: "Title" }, { key: "subtitle", label: "Subtitle" }, { key: "leader", label: "Leader" }],
      renderForm: ({ row, setRow, onSave, onCancel, saving, onUploadingChange }) => (
        <div className="admin-card admin-form">
          <FormFields.Text label="Title" value={row.title} onChange={(v) => setRow({ ...row, title: v })} required />
          <FormFields.Text label="Subtitle" value={row.subtitle} onChange={(v) => setRow({ ...row, subtitle: v })} />
          <FormFields.Text label="Icon (e.g. music, handshake)" value={row.icon} onChange={(v) => setRow({ ...row, icon: v })} />
          <FormFields.Text label="Description" value={row.description} onChange={(v) => setRow({ ...row, description: v })} textarea />
          <FormFields.Image label="Ministry image" value={row.image} folder="ministries" onChange={(v) => setRow((current) => ({ ...current, image: v }))} onUploadingChange={onUploadingChange} />
          <FormFields.Text label="Leader" value={row.leader} onChange={(v) => setRow({ ...row, leader: v })} />
          <FormFields.Text label="Meeting day" value={row.meeting_day} onChange={(v) => setRow({ ...row, meeting_day: v })} />
          <FormFields.Text label="Meeting time" value={row.meeting_time} onChange={(v) => setRow({ ...row, meeting_time: v })} />
          <FormFields.Text label="Location" value={row.location} onChange={(v) => setRow({ ...row, location: v })} />
          <FormFields.Number label="Sort order" value={row.sort} onChange={(v) => setRow({ ...row, sort: Number(v) })} />
          <FormFields.Checkbox label="Published" checked={row.published} onChange={(v) => setRow({ ...row, published: v })} />
          <FormFields.Actions onSave={() => onSave(row)} onCancel={onCancel} saving={saving} />
        </div>
      ),
    }} />
  );
}
