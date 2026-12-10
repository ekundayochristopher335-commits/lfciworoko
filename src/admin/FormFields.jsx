/* Reusable admin form field components */
import { useEffect, useRef, useState } from "react";
import { uploadMediaFile } from "../lib/admin";

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_IMAGE_SIZE = 20 * 1024 * 1024;

function Field({ label, children }) {
  return <label className="admin-field"><span>{label}</span>{children}</label>;
}

function ImageField({ label = "Image", value, onChange, folder = "images", onUploadingChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const active = useRef(true);
  const uploadingRef = useRef(false);
  const fileInput = useRef(null);

  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
      if (uploadingRef.current) onUploadingChange?.(false);
    };
  }, [onUploadingChange]);

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || uploadingRef.current) return;
    if (!IMAGE_TYPES.has(file.type)) { setError("Choose a JPG, PNG, WebP, or GIF image."); return; }
    if (file.size > MAX_IMAGE_SIZE) { setError("Image must be 20 MB or smaller."); return; }

    setError("");
    setUploading(true);
    uploadingRef.current = true;
    onUploadingChange?.(true);
    try {
      const result = await uploadMediaFile(file, folder);
      if (!active.current) return;
      if (result.error) setError(result.error);
      else onChange(result.url);
    } catch (uploadError) {
      if (active.current) setError(uploadError.message || "Upload failed. Try again.");
    } finally {
      uploadingRef.current = false;
      if (active.current) {
        setUploading(false);
        onUploadingChange?.(false);
      }
    }
  };

  return (
    <div className="admin-field">
      <span>{label}</span>
      <div className="admin-image-controls">
        <input type="text" value={value || ""} onChange={(event) => { setError(""); onChange(event.target.value); }} placeholder="Paste image URL or upload a file" disabled={uploading} aria-label={`${label} URL`} />
        <button type="button" className="admin-btn admin-image-upload" onClick={() => fileInput.current?.click()} disabled={uploading}>{uploading ? "Uploading…" : "Upload image"}</button>
        <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={upload} disabled={uploading} hidden />
      </div>
      {error && <small className="admin-image-error" role="alert">{error}</small>}
      {value && <img className="admin-image-preview" src={value} alt="Selected image preview" loading="lazy" />}
    </div>
  );
}

export const FormFields = {
  Image: ImageField,
  Text: ({ label, value, onChange, required, textarea, type = "text" }) => (
    <Field label={label + (required ? " *" : "")}>
      {textarea ? (
        <textarea value={value || ""} onChange={(e) => onChange(e.target.value)} rows={4} />
      ) : (
        <input type={type} value={value || ""} onChange={(e) => onChange(e.target.value)} />
      )}
    </Field>
  ),
  Number: ({ label, value, onChange }) => (
    <FormFields.Text label={label} value={value} onChange={onChange} type="number" />
  ),
  Checkbox: ({ label, checked, onChange }) => (
    <label className="admin-field admin-field-check">
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  ),
  Select: ({ label, value, onChange, options }) => (
    <Field label={label}>
      <select value={value || ""} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  ),
  Actions: ({ onSave, onCancel, saving, disabled = false }) => (
    <div className="admin-form-actions">
      <button className="admin-btn admin-btn-primary" onClick={onSave} disabled={saving || disabled}>{saving ? "Saving…" : "Save"}</button>
      <button className="admin-btn" onClick={onCancel}>Cancel</button>
    </div>
  ),
};
