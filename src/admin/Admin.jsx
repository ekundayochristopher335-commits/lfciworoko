import { Routes, Route, Navigate } from "react-router-dom";
import { AdminAuthProvider, useAdminAuth } from "./AdminAuth";
import AdminLayout from "./AdminLayout";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Services from "./pages/Services";
import Events from "./pages/Events";
import Sermons from "./pages/Sermons";
import Ministries from "./pages/Ministries";
import Leadership from "./pages/Leadership";
import Gallery from "./pages/Gallery";
import Testimonies from "./pages/Testimonies";
import Pages from "./pages/Pages";
import Contact from "./pages/Contact";
import Prayer from "./pages/Prayer";
import Settings from "./pages/Settings";
import Social from "./pages/Social";
import Navigation from "./pages/Navigation";
import Users from "./pages/Users";
import Activity from "./pages/Activity";

/* Pathless layout route: guards auth, renders the sidebar shell. */
function RequireAdmin() {
  const { user, role, loading } = useAdminAuth();
  if (loading) return <div className="admin-loading" style={{ padding: 60 }}>Loading…</div>;
  if (!user || !role) return <Navigate to="/admin/login" replace />;
  return <AdminLayout />;
}

export default function Admin() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />

        <Route element={<RequireAdmin />}>
          <Route index element={<Dashboard />} />
          <Route path="services" element={<Services />} />
          <Route path="events" element={<Events />} />
          <Route path="sermons" element={<Sermons />} />
          <Route path="ministries" element={<Ministries />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="testimonies" element={<Testimonies />} />
          <Route path="content" element={<Pages />} />
          <Route path="contact" element={<Contact />} />
          <Route path="prayer" element={<Prayer />} />
          <Route path="settings" element={<Settings />} />
          <Route path="social" element={<Social />} />
          <Route path="navigation" element={<Navigation />} />
          <Route path="users" element={<Users />} />
          <Route path="activity" element={<Activity />} />
        </Route>

        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminAuthProvider>
  );
}
