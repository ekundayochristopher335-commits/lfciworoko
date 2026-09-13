import { Link } from "react-router-dom";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

export default function Events() {
  const { events } = useChurch();
  usePageTitle("Events & Programs");
  return (
    <>
      <PageHero
        eyebrow="What's Next"
        title="Events & Gatherings"
        text="Stay connected with worship services, conventions, power nights and special church events."
        image="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section">
        <div className="container events-directory">
          {events.map((event) => (
            <Link className="event-detail-card" to={`/events/${event.slug}`} key={event.slug}>
              <img src={event.image} alt={event.title} loading="lazy" />
              <div className="event-detail-copy">
                <span>{event.subtitle}</span>
                <h2>{event.title}</h2>
                <p>{event.text}</p>
                <small>
                  <Clock size={14} /> {event.date} &nbsp; <MapPin size={14} /> {event.location}
                </small>
                <b>
                  View Event <ArrowRight size={15} />
                </b>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
