import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

export default function Sermons() {
  const { sermons } = useChurch();
  usePageTitle("Sermons");
  return (
    <>
      <PageHero
        eyebrow="The Word"
        title="Messages That Build Your Faith"
        text="Watch and revisit messages designed to encourage, challenge and strengthen your walk with God."
        image="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section">
        <div className="container sermon-archive">
          {sermons.map((s, i) => (
            <Link to={`/sermons/${s.slug}`} className={`archive-sermon ${i === 0 ? "featured" : ""}`} key={s.slug}>
              <img src={s.image} alt={s.title} loading="lazy" />
              <span className="archive-play">
                <Play size={17} fill="currentColor" />
              </span>
              <div>
                <small>
                  {s.speaker} · {s.category}
                </small>
                <h2>{s.title}</h2>
                <p>{s.excerpt}</p>
                <b>
                  Watch Message <ArrowRight size={15} />
                </b>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
