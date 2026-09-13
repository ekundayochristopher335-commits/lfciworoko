import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import Lightbox from "../components/ui/Lightbox";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

export default function Gallery() {
  const { galleryImages, whatsappChannel } = useChurch();
  usePageTitle("Gallery");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <>
      <PageHero
        eyebrow="Moments"
        title="Our Gallery"
        text="Worship moments, student fellowship, graduate celebrations, and community outreach from across the year."
        image="https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <Reveal key={img.src} className={i === 0 ? "is-featured" : ""}>
                <button type="button" className="gallery-item" onClick={() => setLightboxIndex(i)}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  <span>View</span>
                </button>
              </Reveal>
            ))}
          </div>
          <div className="share-testimony">
            <h2>See more on our channel</h2>
            <p>Fresh photos and updates are posted regularly on our official WhatsApp channel.</p>
            <a className="button gold" href={whatsappChannel} target="_blank" rel="noopener noreferrer">
              View From Channel <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <Lightbox images={galleryImages} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={setLightboxIndex} />
    </>
  );
}
