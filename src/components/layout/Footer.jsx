import { Link } from "react-router-dom";
import { Instagram, Youtube, MapPin, Phone, Mail, Music2, Globe2 } from "lucide-react";
import { useChurch } from "../../lib/useChurch";
import WhatsAppIcon from "./WhatsAppIcon";

const socialIcon = {
  whatsapp: () => <WhatsAppIcon size={15} />,
  instagram: () => <Instagram size={15} />,
  music: () => <Music2 size={15} />,
  youtube: () => <Youtube size={15} />,
};

export default function Footer() {
  const { church, socials, whatsappChannel, serviceTimes } = useChurch();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <Link className="brand footer-brand" to="/">
            <img className="brand-logo" src="/images/logo.png" alt="Living Faith Church logo" width="43" height="43" />
            <span>
              <strong>LIVING FAITH CHURCH</strong>
              <small>WINNERS CHAPEL · IWOROKO</small>
            </span>
          </Link>
          <p>{church.description}</p>
          <div className="socials">
            {socials.filter((s) => s.href).map((s) => {
              const Icon = socialIcon[s.icon] || Globe2;
              return (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  <Icon />
                </a>
              );
            })}
          </div>
          <a className="footer-channel" href={whatsappChannel} target="_blank" rel="noopener noreferrer">
            Join our WhatsApp Channel →
          </a>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/about">About Us</Link>
          <Link to="/ministries">Departments</Link>
          <Link to="/sermons">Sermons</Link>
          <Link to="/events">Events</Link>
          <Link to="/gallery">Gallery</Link>
        </div>

        <div>
          <h4>Connect</h4>
          <Link to="/testimonies">Testimonies</Link>
          <Link to="/alumni">Alumni & Graduates</Link>
          <Link to="/give">Give</Link>
          <Link to="/contact">Prayer Request</Link>
          <Link to="/contact">Plan Your Visit</Link>
        </div>

        <div>
          <h4>Visit Us</h4>
          <p className="footer-contact"><MapPin size={15} /> {church.location}</p>
          <p className="footer-contact"><Phone size={15} /> {church.phoneDisplay}</p>
          <p className="footer-contact"><Mail size={15} /> {church.email}</p>
          <div className="footer-times">
            <h4>Sunday Services</h4>
            {(serviceTimes[0]?.times || []).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} {church.fullName}. All rights reserved.</span>
        <span>Winners Chapel · Ado Ekiti, Nigeria</span>
      </div>
    </footer>
  );
}
