import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAdminAuth } from "./AdminAuth";
import { isCmsConfigured } from "../lib/supabase";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: "📊", end: true },
  { label: "Website Content", items: [
    { to: "/admin/homepage", label: "Homepage" },
    { to: "/admin/services", label: "Services" },
    { to: "/admin/events", label: "Events" },
    { to: "/admin/sermons", label: "Sermons" },
    { to: "/admin/ministries", label: "Ministries" },
    { to: "/admin/leadership", label: "Leadership" },
    { to: "/admin/gallery", label: "Gallery" },
    { to: "/admin/testimonies", label: "Testimonies" },
    { to: "/admin/content", label: "Pages" },
  ]},
  { label: "Communication", items: [
    { to: "/admin/contact", label: "Contact Messages" },
    { to: "/admin/prayer", label: "Prayer Requests" },
  ]},
  { label: "Settings", items: [
    { to: "/admin/settings", label: "General" },
    { to: "/admin/social", label: "Social Media" },
    { to: "/admin/navigation", label: "Navigation" },
    { to: "/admin/users", label: "Admin Users" },
    { to: "/admin/activity", label: "Activity Log" },
  ]},
];

export default function AdminLayout() {
  const { user, role, logout } = useAdminAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => { await logout(); nav("/admin/login"); };

  return (
    <div className="admin-shell">
      <button className="admin-mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">☰</button>
      <aside className={`admin-sidebar ${open ? "open" : ""}`}>
        <div className="admin-brand">
          <Link to="/admin"><strong>LFC Iworoko</strong><small>Admin</small></Link>
        </div>
        <nav className="admin-nav">
          {NAV.map((section, i) =>
            section.to ? (
              <NavLink key={i} to={section.to} end={section.end} className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`} onClick={() => setOpen(false)}>
                <span className="admin-nav-icon">{section.icon}</span>{section.label}
              </NavLink>
            ) : (
              <div key={i} className="admin-nav-group">
                <span className="admin-nav-group-title">{section.label}</span>
                {section.items.map((item) => (
                  <NavLink key={item.to} to={item.to} className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`} onClick={() => setOpen(false)}>
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )
          )}
        </nav>
        <div className="admin-sidebar-footer">
          {user && <small className="admin-user-email">{user.email}<br /><span className="admin-user-role">{role}</span></small>}
          <button className="admin-logout" onClick={handleLogout}>Sign Out</button>
          <Link to="/" className="admin-view-site" target="_blank">View Site →</Link>
        </div>
      </aside>
      <main className="admin-main">
        {!isCmsConfigured && (
          <div className="admin-banner">
            <strong>CMS not configured.</strong> Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in your <code>.env</code> file, then seed the database (see <code>supabase/README.md</code>).
          </div>
        )}
        <Outlet />
      </main>
    </div>
  );
}