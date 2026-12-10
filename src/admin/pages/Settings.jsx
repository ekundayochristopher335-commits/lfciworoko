import { useEffect, useState } from "react";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";

export default function Settings() {
  const [s, setS] = useState(null);
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { (async () => { try { setS(await api.getSettings()); } catch {} })(); }, []);

  const save = async () => {
    if (uploading || saving) return;
    setSaving(true); setMsg("");
    const { id, created_at, updated_at, ...rest } = s;
    const { error } = await api.saveSettings(rest);
    setSaving(false);
    setMsg(error ? "Error: " + error : "Settings saved successfully.");
  };

  const set = (k) => (v) => setS((current) => ({ ...current, [k]: v }));

  if (!s) return <div className="admin-page"><div className="admin-loading">Loading…</div></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>General Settings</h1></div>
      {msg && <div className={`admin-alert ${msg.startsWith("Error") ? "admin-alert-error" : "admin-alert-success"}`}>{msg}</div>}
      <div className="admin-card admin-form">
        <h2>Church Information</h2>
        <FormFields.Text label="Church Name" value={s.name} onChange={set("name")} />
        <FormFields.Text label="Full Name" value={s.full_name} onChange={set("full_name")} />
        <FormFields.Text label="Tagline" value={s.tagline} onChange={set("tagline")} />
        <FormFields.Text label="Description" value={s.description} onChange={set("description")} textarea />
        <FormFields.Text label="Address" value={s.location} onChange={set("location")} textarea />
        <FormFields.Text label="Location (short)" value={s.location_short} onChange={set("location_short")} />
        <FormFields.Text label="Phone" value={s.phone_display} onChange={set("phone_display")} />
        <FormFields.Text label="Phone (raw, no +)" value={s.phone_raw} onChange={set("phone_raw")} />
        <FormFields.Text label="Email" value={s.email} onChange={set("email")} />
        <FormFields.Text label="WhatsApp number" value={s.whatsapp_number} onChange={set("whatsapp_number")} />
        <FormFields.Text label="Google Maps embed URL" value={s.map_url} onChange={set("map_url")} />
        <FormFields.Text label="Copyright text" value={s.copyright_text} onChange={set("copyright_text")} />
        <h2 style={{ marginTop: 24 }}>SEO</h2>
        <FormFields.Text label="SEO Title" value={s.seo_title} onChange={set("seo_title")} />
        <FormFields.Text label="SEO Description" value={s.seo_description} onChange={set("seo_description")} textarea />
        <FormFields.Image label="Social sharing image" value={s.og_image} folder="settings" onChange={set("og_image")} onUploadingChange={setUploading} />
        <FormFields.Actions onSave={save} onCancel={() => {}} saving={saving || uploading} />
      </div>
    </div>
  );
}
