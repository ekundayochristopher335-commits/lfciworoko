import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

export default function Testimonies() {
  const { testimonies, whatsappLink } = useChurch();
  usePageTitle("Testimonies");
  return (
    <>
      <PageHero
        eyebrow="Stories of Grace"
        title="Altar Of Testimony"
        text="Lives transformed, destinies restored, miracles manifested. Real stories from our congregation."
        image="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section">
        <div className="container">
          <div className="testimony-directory">
            {testimonies.map((t) => (
              <Reveal key={t.name}>
                <article>
                  <Quote size={25} />
                  <small>{t.role}</small>
                  <p>"{t.text}"</p>
                  <strong>— {t.name}</strong>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="share-testimony">
            <h2>God did it for you too?</h2>
            <p>
              Your testimony strengthens someone's faith. Share what the Lord has done and let the whole family
              celebrate with you.
            </p>
            <a
              className="button gold"
              href={whatsappLink("*My Testimony*\n\nHello! I want to share what God has done for me: ")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Share Your Testimony <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
