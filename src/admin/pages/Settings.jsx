import { useEffect, useState } from "react";
import * as api from "../../lib/admin";
import { FormFields } from "../FormFields";
import { useAdminAuth } from "../AdminAuth";

export default function Settings() {
  const { role } = useAdminAuth();
  const canEdit = role === "super_admin" || role === "content_admin";
  const [s, setS] = useState(null);
  const [msg, setMsg] = useState("");
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { (async () => { try { setS(await api.getSettings()); } catch (error) { setLoadError(error.message); } })(); }, []);

  const save = async () => {
    if (uploading || saving) return;
    setSaving(true); setMsg("");
    try {
      const { id, created_at, updated_at, ...rest } = s;
      const { error } = await api.saveSettings(rest);
      setMsg(error ? "Error: " + error : "Settings saved successfully.");
    } catch (error) {
      setMsg("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const set = (k) => (v) => setS((current) => ({ ...current, [k]: v }));

  if (!s) return <div className="admin-page">{loadError ? <div className="admin-alert admin-alert-error">{loadError}</div> : <div className="admin-loading">Loading…</div>}</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>General Settings</h1></div>
      {!canEdit && <div className="admin-alert admin-alert-warn">Your {role} role can view these settings. A Super Admin must change your role to Content Admin or Super Admin before you can save changes.</div>}
      {msg && <div className={`admin-alert ${msg.startsWith("Error") ? "admin-alert-error" : "admin-alert-success"}`}>{msg}</div>}
      <div className="admin-card admin-form">
        <fieldset className="admin-readonly-fields" disabled={!canEdit}>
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
        </fieldset>
        <FormFields.Actions onSave={save} onCancel={() => {}} saving={saving || uploading} disabled={!canEdit} />
      </div>
    </div>
  );
}
