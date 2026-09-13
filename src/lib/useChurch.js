import { useCms } from "./CmsContext";
import { church, socials, serviceTimes, departments, leadership, sermons, events, testimonies, giving, imNewSteps, alumni, galleryImages, liveStream, stats, whatsappLink } from "../data/church";

const FALLBACK_NAV = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Ministries", path: "/ministries" },
  { label: "Sermons", path: "/sermons" },
  { label: "Events", path: "/events" },
  { label: "Gallery", path: "/gallery" },
  { label: "Give", path: "/give" },
  { label: "Contact", path: "/contact" },
];

export function useChurch() {
  const { data, loading } = useCms();

  if (!data || loading) {
    return {
      loading: true,
      church, whatsappLink,
      whatsappChannel: "https://whatsapp.com/channel/0029Vb8EeZdAu3aTqHxMdA1L",
      socials, serviceTimes, departments, leadership, sermons, events,
      testimonies, giving, imNewSteps, alumni, galleryImages, liveStream, stats,
      navItems: FALLBACK_NAV, homepageSections: {}, siteContent: {},
      fromDb: false,
    };
  }

  return { loading: false, fromDb: data._fromDb, ...data };
}