import { BrowserRouter, Routes, Route } from "react-router-dom";
import SiteLayout from "./components/layout/SiteLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Ministries from "./pages/Ministries";
import Sermons from "./pages/Sermons";
import SermonDetails from "./pages/SermonDetails";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Gallery from "./pages/Gallery";
import Testimonies from "./pages/Testimonies";
import Alumni from "./pages/Alumni";
import Give from "./pages/Give";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Admin from "./admin/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<Admin />} />
        <Route path="*" element={
          <SiteLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/ministries" element={<Ministries />} />
              <Route path="/sermons" element={<Sermons />} />
              <Route path="/sermons/:slug" element={<SermonDetails />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:slug" element={<EventDetails />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/testimonies" element={<Testimonies />} />
              <Route path="/alumni" element={<Alumni />} />
              <Route path="/give" element={<Give />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </SiteLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}
