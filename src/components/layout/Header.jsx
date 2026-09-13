import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useChurch } from "../../lib/useChurch";

const FALLBACK_LINKS = [
  ["/", "Home"],
  ["/about", "About"],
  ["/ministries", "Ministries"],
  ["/sermons", "Sermons"],
  ["/events", "Events"],
  ["/gallery", "Gallery"],
  ["/give", "Give"],
  ["/contact", "Contact"],
];

export default function Header() {
  const { navItems } = useChurch();
  const links = navItems && navItems.length ? navItems.map((i) => [i.path, i.label]) : FALLBACK_LINKS;
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "light");

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("lfc-theme", next);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <header className="site-header">
      <div className="nav-shell container">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img className="brand-logo" src="/images/logo.png" alt="Living Faith Church logo" width="43" height="43" />
          <span>
            <strong>LIVING FAITH CHURCH</strong>
            <small>WINNERS CHAPEL · IWOROKO</small>
          </span>
        </Link>

        <nav id="main-nav" className={open ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          <Link className="nav-mobile-cta" to="/contact" onClick={() => setOpen(false)}>
            Plan Your Visit →
          </Link>
          <Link className="nav-mobile-cta nav-mobile-secondary" to="/testimonies" onClick={() => setOpen(false)}>
            Testimonies
          </Link>
          <Link className="nav-mobile-cta nav-mobile-secondary" to="/alumni" onClick={() => setOpen(false)}>
            Alumni
          </Link>
        </nav>

        <div className="nav-tools">
          <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link className="desktop-visit" to="/contact">
            Plan Your Visit
          </Link>
          <button
            className="icon-button menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-nav"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  );
}
