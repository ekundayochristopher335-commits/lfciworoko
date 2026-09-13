import { useState } from "react";
import { Send } from "lucide-react";
import Modal from "./Modal";
import { useChurch } from "../../lib/useChurch";
import { submitPrayerRequest } from "../../lib/admin";

const FIELDS = [
  { key: "name", label: "Name", type: "text" },
  { key: "age", label: "Age", type: "text" },
  { key: "phone", label: "Phone", type: "tel" },
  { key: "address", label: "Address", type: "text" },
];

export default function ImNewForm({ open, onClose }) {
  const { whatsappLink } = useChurch();
  const [form, setForm] = useState({ name: "", age: "", phone: "", address: "", prayer: "" });

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      "*New Visitor Registration*",
      `*Name:* ${form.name}`,
      `*Age:* ${form.age}`,
      `*Phone:* ${form.phone}`,
      `*Address:* ${form.address}`,
      `*Prayer Request:* ${form.prayer}`,
    ].join("\n");
    submitPrayerRequest({ name: form.name, contact: form.phone, request: `Age ${form.age} · ${form.address} — ${form.prayer}` }).catch(() => {});
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setForm({ name: "", age: "", phone: "", address: "", prayer: "" });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="I'm New — Register Your Visit"
      description="Share your details and our team will reach out before Sunday. This opens WhatsApp with your details ready to send."
    >
      <form onSubmit={handleSubmit} className="modal-form">
        <div className="modal-grid">
          {FIELDS.map((f) => (
            <label key={f.key}>
              {f.label} *
              <input required type={f.type} value={form[f.key]} onChange={update(f.key)} />
            </label>
          ))}
        </div>
        <label>
          Prayer Request *
          <textarea required rows={4} value={form.prayer} onChange={update("prayer")} />
        </label>
        <div className="modal-actions">
          <button type="button" className="button ghost-dark" onClick={onClose}>
            Close
          </button>
          <button type="submit" className="button gold">
            <Send size={15} /> Send via WhatsApp
          </button>
        </div>
      </form>
    </Modal>
  );
}
