import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

export default function SermonDetails() {
  const { sermons } = useChurch();
  const { slug } = useParams();
  const sermon = sermons.find((s) => s.slug === slug) || sermons[0];
  usePageTitle(sermon.title);

  return (
    <>
      <PageHero
        eyebrow={`Sermon · ${sermon.category}`}
        title={sermon.title}
        text={`${sermon.speaker} · ${sermon.duration}`}
        image={sermon.image}
      />
      <section className="section">
        <div className="container sermon-detail">
          <Link className="back-link" to="/sermons">
            <ArrowLeft size={15} /> Back to Sermons
          </Link>
          <div className="video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${sermon.videoId}`}
              title={sermon.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <span className="eyebrow">About This Message</span>
          <h2>{sermon.title}</h2>
          <p>
            {sermon.excerpt} Preached by {sermon.speaker} at Living Faith Church (Winners Chapel) Iworoko.
          </p>
          <a className="button gold" href={sermon.href} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={15} /> Watch on YouTube
          </a>
        </div>
      </section>
    </>
  );
}
