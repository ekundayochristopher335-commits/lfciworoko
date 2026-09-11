import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import ScrollProgress from "./ScrollProgress";
import WhatsAppFloat from "./WhatsAppFloat";

export default function SiteLayout({ children }) {
  useEffect(() => {
    const stored = (() => {
      try {
        return localStorage.getItem("lfc-theme");
      } catch {
        return null;
      }
    })();
    const preferred = stored || (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", preferred);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <ScrollToTop />
      <ScrollProgress />
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
