import { useState } from "react";
import { Send } from "lucide-react";
import Modal from "./Modal";
import { useChurch } from "../../lib/useChurch";

export default function DepartmentJoinForm({ open, department, onOpenChange }) {
  const { whatsappLink } = useChurch();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      "*Department Inquiry Form*",
      `*Department:* ${department}`,
      `*Name:* ${form.name}`,
      `*Email:* ${form.email}`,
      `*Phone:* ${form.phone}`,
      form.message && `*Message:* ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setForm({ name: "", email: "", phone: "", message: "" });
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onClose={() => onOpenChange(false)}
      title={department ? `Join ${department}` : "Join a Department"}
      description={
        department
          ? `Fill out this form to express your interest in the ${department} department. It opens WhatsApp with your details ready to send.`
          : undefined
      }
    >
      <form onSubmit={handleSubmit} className="modal-form">
        <label>
          Name *
          <input required placeholder="Your full name" value={form.name} onChange={update("name")} />
        </label>
        <label>
          Email *
          <input required type="email" placeholder="you@example.com" value={form.email} onChange={update("email")} />
        </label>
        <label>
          Phone Number *
          <input required placeholder="Your phone number" value={form.phone} onChange={update("phone")} />
        </label>
        <label>
          Message
          <textarea
            rows={3}
            placeholder="Tell us about your interest or experience..."
            value={form.message}
            onChange={update("message")}
          />
        </label>
        <div className="modal-actions">
          <button type="button" className="button ghost-dark" onClick={() => onOpenChange(false)}>
            Cancel
          </button>
          <button type="submit" className="button gold">
            <Send size={15} /> Send via WhatsApp
          </button>
        </div>
      </form>
    </Modal>
  );
}
