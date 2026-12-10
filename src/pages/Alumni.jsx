import { ArrowRight } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

export default function Alumni() {
  const { alumni, whatsappLink, siteContent } = useChurch();
  const alumniContent = siteContent.alumni_page || {};
  const highlights = Array.isArray(alumniContent.highlights) ? alumniContent.highlights : alumni.highlights;
  usePageTitle("Alumni & Graduates");
  return (
    <>
      <PageHero
        eyebrow="Students & Graduates"
        title="Graduate & Alumni Ministry"
        text={alumniContent.intro || alumni.intro}
        image="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section">
        <div className="container">
          <div className="alumni-grid">
            {highlights.map((item, i) => (
              <Reveal key={item.title}>
                <article className="alumni-card">
                  <small>0{i + 1}</small>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="share-testimony alumni-invite">
            <h2>Join the alumni circle</h2>
            <p>{alumniContent.invite || alumni.invite}</p>
            <a
              className="button gold"
              href={whatsappLink("Hello! I'm an alumnus/graduate and I'd like to join the Living Faith Iworoko alumni circle.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Alumni WhatsApp Group <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
