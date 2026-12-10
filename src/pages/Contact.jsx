import { useState } from "react";
import { Mail, MapPin, Phone, Send, Clock } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import { useChurch } from "../lib/useChurch";
import { submitContactMessage } from "../lib/admin";
import usePageTitle from "../hooks/usePageTitle";

export default function Contact() {
  const { church, whatsappLink, serviceTimes } = useChurch();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      "*Contact Form*",
      `*Name:* ${form.name}`,
      `*Email:* ${form.email}`,
      `*Subject:* ${form.subject}`,
      `*Message:* ${form.message}`,
    ].join("\n");
    submitContactMessage({ name: form.name, email: form.email, phone: "", subject: form.subject, message: form.message }).catch(() => {});
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="We'd Love To Hear From You"
        text="Questions, prayer requests, first-time visits or just a hello — reach out to us any time."
        image="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section">
        <div className="container contact-page-grid">
          <div>
            <span className="eyebrow">Visit & Connect</span>
            <h2>Let's connect.</h2>
            <p className="lead">
              Whether you are a student, graduate, or family member, our church team is ready to connect. Send a
              message, ask for prayer, or find the best way to join us in person or online.
            </p>
            <div className="contact-details">
              <div>
                <MapPin />
                <span>
                  <b>Location</b>
                  {church.location}
                </span>
              </div>
              <div>
                <Phone />
                <span>
                  <b>Phone / WhatsApp</b>
                  {church.phoneDisplay}
                </span>
              </div>
              <div>
                <Mail />
                <span>
                  <b>Email</b>
                  {church.email}
                </span>
              </div>
              <div>
                <Clock />
                <span>
                  <b>Service Times</b>
                  {serviceTimes[0]?.times?.join(" · ") || "Sunday service times to be announced"} · Covenant Hour of Prayer Mon–Fri 5:30 AM · Midweek Wed 5:30 PM – 7:00 PM
                </span>
              </div>
            </div>
            <div className="contact-map">
              <iframe
                src="https://www.google.com/maps?q=M67Q+R33,+Ado+-+Iworoko+-+Ifaki+Rd,+Ado+Ekiti+360102,+Ekiti&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Church location map"
              />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a Message</h3>
            <p className="modal-description">
              This form opens WhatsApp with your message ready to send — the fastest way to reach our team.
            </p>
            <label>
              Name
              <input required placeholder="Your full name" value={form.name} onChange={update("name")} />
            </label>
            <label>
              Email
              <input required type="email" placeholder="you@example.com" value={form.email} onChange={update("email")} />
            </label>
            <label>
              Subject
              <input required placeholder="How can we help?" value={form.subject} onChange={update("subject")} />
            </label>
            <label>
              Message
              <textarea required placeholder="Write your message..." value={form.message} onChange={update("message")} />
            </label>
            <button className="button gold" type="submit">
              <Send size={16} /> Send via WhatsApp
            </button>
            {sent && (
              <p className="success">
                Thank you! WhatsApp should have opened with your message ready. If it didn't, call us at{" "}
                {church.phoneDisplay}.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
