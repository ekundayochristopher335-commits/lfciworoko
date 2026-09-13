/* Reusable admin form field components */

function Field({ label, children }) {
  return <label className="admin-field"><span>{label}</span>{children}</label>;
}

export const FormFields = {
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
  Actions: ({ onSave, onCancel, saving }) => (
    <div className="admin-form-actions">
      <button className="admin-btn admin-btn-primary" onClick={onSave} disabled={saving}>{saving ? "Saving…" : "Save"}</button>
      <button className="admin-btn" onClick={onCancel}>Cancel</button>
    </div>
  ),
};