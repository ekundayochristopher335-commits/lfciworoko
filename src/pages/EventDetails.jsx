import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, CalendarDays } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

export default function EventDetails() {
  const { events, whatsappLink } = useChurch();
  const { slug } = useParams();
  const event = events.find((e) => e.slug === slug) || events[0];
  usePageTitle(event.title);

  return (
    <>
      <PageHero
        eyebrow="Upcoming Event"
        title={event.title}
        text={`${event.subtitle} · ${event.date}`}
        image={event.image}
      />
      <section className="section">
        <div className="container event-detail-page">
          <Link className="back-link" to="/events">
            <ArrowLeft size={15} /> Back to Events
          </Link>
          <img src={event.image} alt={event.title} loading="lazy" />
          <div className="event-meta">
            <span>
              <CalendarDays size={16} /> {event.date}
            </span>
            <span>
              <Clock size={16} /> {event.time}
            </span>
            <span>
              <MapPin size={16} /> {event.location}
            </span>
          </div>
          <h2>{event.subtitle}</h2>
          <p>{event.text}</p>
          <p>
            Come expecting your miracle. For enquiries, updates and full schedules, reach us on WhatsApp — we would
            love to host you at Living Faith Church Iworoko.
          </p>
          <a
            className="button gold"
            href={whatsappLink(`Hello! I'd like to know more about ${event.title} (${event.date}).`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire via WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
