import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStats, listActivity, listEvents, listContactMessages, listPrayerRequests } from "../lib/admin";
import { isCmsConfigured } from "../lib/supabase";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [s, act, ev, contacts, prayers] = await Promise.all([
          getStats(), listActivity(8), listEvents("published"),
          listContactMessages("new"), listPrayerRequests("new"),
        ]);
        setStats(s); setActivity(act);
        setUpcoming((ev || []).filter((e) => e.status === "published").slice(0, 5));
      } catch { /* not authed */ }
      setLoading(false);
    })();
  }, []);

  if (!isCmsConfigured) {
    return (
      <div className="admin-page"><h1>Dashboard</h1>
        <div className="admin-card"><p>The CMS database is not configured yet.</p>
        <ol><li>Create a Supabase project at <a href="https://supabase.com" target="_blank" rel="noreferrer">supabase.com</a></li>
        <li>Run <code>supabase/schema.sql</code>, <code>seed.sql</code>, <code>storage.sql</code> in the SQL editor</li>
        <li>Copy <code>.env.example</code> to <code>.env</code> and add your URL + anon key</li>
        <li>Restart the dev server and sign in</li></ol></div>
      </div>
    );
  }

  const cards = stats ? [
    { label: "Events", value: stats.events, to: "/admin/events" },
    { label: "Sermons", value: stats.sermons, to: "/admin/sermons" },
    { label: "Ministries", value: stats.ministries, to: "/admin/ministries" },
    { label: "Gallery Albums", value: stats.albums, to: "/admin/gallery" },
    { label: "Testimonials", value: stats.testimonies, to: "/admin/testimonies" },
    { label: "Contact Messages", value: stats.contacts, to: "/admin/contact" },
    { label: "Prayer Requests", value: stats.prayers, to: "/admin/prayer" },
  ] : [];

  return (
    <div className="admin-page">
      <div className="admin-page-header"><h1>Dashboard</h1></div>

      {loading ? <div className="admin-loading">Loading…</div> : (
        <>
          <div className="admin-stats">
            {cards.map((c) => (
              <Link key={c.label} to={c.to} className="admin-stat-card">
                <strong>{c.value}</strong><span>{c.label}</span>
              </Link>
            ))}
          </div>

          <div className="admin-grid-2">
            <div className="admin-card">
              <h2>Quick Actions</h2>
              <div className="admin-quick-actions">
                <Link to="/admin/events?new=1" className="admin-btn admin-btn-primary">+ Add Event</Link>
                <Link to="/admin/sermons?new=1" className="admin-btn">+ Add Sermon</Link>
                <Link to="/admin/ministries?new=1" className="admin-btn">+ Add Ministry</Link>
                <Link to="/admin/testimonies?new=1" className="admin-btn">+ Add Testimony</Link>
                <Link to="/admin/gallery?new=1" className="admin-btn">+ New Album</Link>
              </div>
            </div>

            <div className="admin-card">
              <h2>Upcoming Events</h2>
              {upcoming.length === 0 ? <p className="admin-empty">No upcoming events.</p> : (
                <ul className="admin-list">
                  {upcoming.map((e) => (
                    <li key={e.id}><Link to={`/admin/events?edit=${e.id}`}>{e.title}</Link>
                      <small>{e.start_time} · {e.location}</small></li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="admin-card">
            <h2>Recent Activity</h2>
            {activity.length === 0 ? <p className="admin-empty">No activity yet.</p> : (
              <ul className="admin-activity">
                {activity.map((a) => (
                  <li key={a.id}>
                    <span className="admin-activity-action">{a.user_name} {a.action}d {a.subject_type}</span>
                    <small>{a.subject_title || "—"} · {new Date(a.created_at).toLocaleString()}</small>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}