import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Play,
  MapPin,
  Sun,
  HandHeart,
  BookOpen,
  Clock,
  Users,
  Home as HomeIcon,
  Sparkles,
  Sprout,
} from "lucide-react";
import Reveal from "../components/ui/Reveal";
import SectionIntro from "../components/ui/SectionIntro";
import Countdown from "../components/ui/Countdown";
import DepartmentJoinForm from "../components/ui/DepartmentJoinForm";
import ImNewForm from "../components/ui/ImNewForm";
import {
  church,
  serviceTimes,
  departments,
  leadership,
  sermons,
  events,
  testimonies,
  galleryImages,
  giving,
  imNewSteps,
  liveStream,
  stats,
} from "../data/church";
import churchAboutImage from "../assets/images/church/church-image.png";

const heroImage =
  "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=2200&q=90";
const churchImage =
  "https://images.unsplash.com/photo-1510590337019-5ef8d3d32116?auto=format&fit=crop&w=1600&q=90";

const serviceIcon = { sun: Sun, handPrayer: HandHeart, book: BookOpen };
const stepIcon = { home: HomeIcon, sparkles: Sparkles, clock: Clock, users: Users, sprout: Sprout };

export default function Home() {
  const [joinDept, setJoinDept] = useState(null);
  const [imNewOpen, setImNewOpen] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div
          className="hero-image"
          style={{
            backgroundImage: `linear-gradient(100deg,rgba(3,15,28,.94),rgba(3,15,28,.68) 46%,rgba(3,15,28,.26)),url("${heroImage}")`,
          }}
        />
        <div className="container hero-content">
          <Reveal>
            <span className="hero-kicker">LIVING FAITH CHURCH · WINNERS CHAPEL · IWOROKO</span>
            <h1>
              Living Faith <em>Iworoko</em>
            </h1>
            <p className="hero-tagline">{church.tagline}.</p>
            <p className="hero-copy">{church.description}</p>
            <div className="hero-actions">
              <Link className="button gold" to="/contact">
                Plan Your Visit <ArrowRight size={17} />
              </Link>
              <Link className="button ghost" to="/sermons">
                <span className="play-circle">
                  <Play size={13} fill="currentColor" />
                </span>
                Watch a Message
              </Link>
            </div>
          </Reveal>

          <Reveal className="next-service">
            <span>Join Us This Sunday</span>
            <strong>Sunday Worship</strong>
            <b>7:30 & 9:30 AM</b>
            <small>
              <MapPin size={13} /> Ado - Iworoko - Ifaki Rd
            </small>
          </Reveal>
        </div>
      </section>

      {/* Service times */}
      <section className="week-section">
        <div className="container week-grid">
          <Reveal>
            <SectionIntro
              eyebrow="Service Times"
              title={
                <>
                  Join Us
                  <br />
                  This Week
                </>
              }
              text="Powerful praise, life-changing sermons rooted in God's word, and an atmosphere of faith. Come as you are."
            />
          </Reveal>
          <div className="service-list">
            {serviceTimes.map((s) => {
              const Icon = serviceIcon[s.icon] || Clock;
              return (
                <Reveal key={s.day}>
                  <article className={`service-card ${s.highlight ? "is-highlight" : ""}`}>
                    <span className="service-icon">
                      <Icon size={18} />
                    </span>
                    <h3>{s.day}</h3>
                    <strong>{s.times.join(" · ")}</strong>
                    <p>{s.title}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <img className="week-photo" src={churchImage} alt="Worship at Living Faith Church Iworoko" loading="lazy" />
        </div>
      </section>

      {/* About band */}
      <section className="about-band">
        <div className="container about-band-grid">
          <div className="about-image-wrap">
            <img src={churchAboutImage} alt="Church community" loading="lazy" />
          </div>
          <Reveal className="about-band-copy">
            <span className="eyebrow light">About Us</span>
            <h2>
              A Commission
              <br />
              Of Faith
            </h2>
            <p>
              We are a faith-based, word-driven commission dedicated to the liberation of mankind through the
              preaching of the word of faith. Living Faith Church (Winners Chapel) Iworoko is a vibrant community
              where lives are transformed through the power of God's word.
            </p>
            <Link className="button gold" to="/about">
              Learn More About Us <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="values-stack">
            {stats.map((s, i) => (
              <div key={s.label}>
                <span>0{i + 1}</span>
                <b>{s.value}</b>
                <p>{s.label}</p>
              </div>
            ))}
            <div>
              <span>04</span>
              <b>Every Service</b>
              <p>An encounter with the living God</p>
            </div>
          </div>
        </div>
      </section>

      {/* Live stream */}
      <section id="live" className="live-section">
        <div className="container live-grid">
          <Reveal>
            <SectionIntro
              eyebrow="Live"
              title={
                <>
                  Join The
                  <br />
                  Live Service
                </>
              }
              text="Worship with us in real time from anywhere in the world. Our Sunday services stream live on YouTube."
            />
            <Countdown />
            <a className="button gold" href={liveStream.youtubeHref} target="_blank" rel="noopener noreferrer">
              <Play size={15} fill="currentColor" /> Join Live Service
            </a>
          </Reveal>
          <Reveal className="live-cover">
            <img src={liveStream.cover} alt="Live service at Living Faith Church Iworoko" loading="lazy" />
            <span className="live-badge">LIVE</span>
          </Reveal>
        </div>
      </section>

      {/* Leadership — editorial redesign */}
      <section className="leadership-section">
        <div className="container">
          <Reveal className="leadership-header">
            <span className="eyebrow">Our Leadership</span>
            <h2>Meet Our Leaders</h2>
            <p className="leadership-intro">
              Led by devoted ministers who serve the congregation with passion and advance the
              church&apos;s vision of faith, hope, and liberation.
            </p>
          </Reveal>

          {/* Bishop Oyedepo — featured profile */}
          <Reveal className="leader-profile leader-bishop">
            <div className="leader-portrait">
              <img src={leadership[0].image} alt="Bishop David O. Oyedepo — General Overseer, Living Faith Church Worldwide" loading="lazy" />
            </div>
            <div className="leader-info">
              <span className="leader-role">General Overseer — Living Faith Church Worldwide</span>
              <h3 className="leader-name">Bishop David O. Oyedepo</h3>
              <p className="leader-desc">{leadership[0].text}</p>
            </div>
          </Reveal>

          {/* Resident Pastor */}
          <Reveal className="leader-profile leader-pastor">
            <div className="leader-portrait">
              <img src={leadership[1].image} alt="Pastor Micheal — Resident Pastor, Winners Chapel Iworoko" loading="lazy" />
            </div>
            <div className="leader-info">
              <span className="leader-role">Resident Pastor</span>
              <h3 className="leader-name">Pastor Micheal</h3>
              <p className="leader-desc">{leadership[1].text}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Departments */}
      <section className="section departments-section">
        <div className="container">
          <Reveal>
            <SectionIntro
              eyebrow="Get Involved"
              title="Our Departments"
              text="Every believer has a place to serve. Tap a department to let us know you're interested — we'll get you connected."
            />
          </Reveal>
          <div className="dept-grid">
            {departments.map((dept) => (
              <Reveal key={dept.id}>
                <button type="button" className="dept-card" onClick={() => setJoinDept(dept.title)}>
                  <small>{dept.subtitle}</small>
                  <h3>{dept.title}</h3>
                  <p>{dept.text}</p>
                  <b>
                    Join This Team <ArrowRight size={14} />
                  </b>
                </button>
              </Reveal>
            ))}
          </div>
          <Link className="text-link" to="/ministries">
            View All Departments <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* The Word */}
      <section className="word-section">
        <div className="container word-grid">
          <Reveal>
            <SectionIntro eyebrow="The Word" title="Latest Sermon" text="Be inspired, challenged and equipped for everyday life." />
            <Link className="button gold" to={`/sermons/${sermons[0].slug}`}>
              Watch Latest Message <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Link to={`/sermons/${sermons[0].slug}`} className="featured-sermon">
            <img src={sermons[0].image} alt={sermons[0].title} loading="lazy" />
            <span className="sermon-play">
              <Play size={20} fill="currentColor" />
            </span>
            <div>
              <h3>{sermons[0].title}</h3>
              <p>
                {sermons[0].speaker} · {sermons[0].category}
              </p>
            </div>
          </Link>
          <div className="recent-list">
            <h4>More Messages</h4>
            {sermons.slice(1).map((s) => (
              <Link to={`/sermons/${s.slug}`} key={s.slug}>
                <img src={s.image} alt="" loading="lazy" />
                <span>
                  <b>{s.title}</b>
                  <small>
                    {s.speaker} · {s.category}
                  </small>
                </span>
              </Link>
            ))}
            <Link className="text-link" to="/sermons">
              View All Messages <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="section events-section">
        <div className="container">
          <Reveal>
            <SectionIntro
              eyebrow="Upcoming Events"
              title="Events & Programs"
              text="Stay connected with the heartbeat of the church — from weekly worship to conventions and power nights."
            />
          </Reveal>
          <div className="events-grid">
            {events.map((event) => (
              <Link to={`/events/${event.slug}`} className="event-card-home" key={event.slug}>
                <img src={event.image} alt={event.title} loading="lazy" />
                <div>
                  <small>{event.date}</small>
                  <h3>{event.title}</h3>
                  <p>
                    <Clock size={13} /> {event.time}
                  </p>
                  <span>
                    View Event <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <Link className="text-link" to="/events">
            View All Events <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Testimonies */}
      <section className="testimony-band">
        <div className="container">
          <Reveal>
            <SectionIntro
              eyebrow="God Did It"
              title="Altar of Testimony"
              text="Lives transformed, destinies restored, miracles manifested. Real stories from our congregation."
            />
          </Reveal>
          <div className="testimony-grid">
            {testimonies.slice(0, 3).map((t) => (
              <Reveal key={t.name}>
                <article>
                  <small>{t.role}</small>
                  <p>"{t.text}"</p>
                  <b>— {t.name}</b>
                </article>
              </Reveal>
            ))}
          </div>
          <Link className="text-link" to="/testimonies">
            View All Testimonies <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="section gallery-strip-section">
        <div className="container">
          <Reveal>
            <SectionIntro
              eyebrow="Moments"
              title="Church Life"
              text="Worship, fellowship and celebration — glimpse life in our family."
            />
          </Reveal>
          <div className="gallery-strip">
            {galleryImages.slice(0, 6).map((img, i) => (
              <Reveal key={img.src} className={i === 0 ? "is-featured" : ""}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </Reveal>
            ))}
          </div>
          <Link className="text-link" to="/gallery">
            View Full Gallery <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Giving */}
      <section className="giving-band">
        <div className="container giving-band-grid">
          <Reveal>
            <SectionIntro
              eyebrow="Partner With Us"
              title={
                <>
                  Giving &
                  <br />
                  Donations
                </>
              }
              text={giving.verse}
            />
          </Reveal>
          <Reveal className="giving-mini">
            {giving.bank.map((b) => (
              <div className="bank-line light" key={b.label}>
                <small>{b.label}</small>
                <b>{b.value}</b>
              </div>
            ))}
            <Link className="button gold" to="/give">
              Give Today <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* I'm New */}
      <section className="section im-new-section">
        <div className="container im-new-grid">
          <Reveal>
            <SectionIntro
              eyebrow="First Time?"
              title="New Here?"
              text="Your journey of a thousand breakthroughs begins with a single step. We're here to guide you."
            />
            <button type="button" className="button gold" onClick={() => setImNewOpen(true)}>
              I'm New — Register <ArrowRight size={16} />
            </button>
          </Reveal>
          <div className="journey-list">
            {imNewSteps.map((step, i) => {
              const Icon = stepIcon[step.icon] || Sparkles;
              return (
                <Reveal key={step.title}>
                  <article className="journey-step">
                    <span className="journey-num">0{i + 1}</span>
                    <div>
                      <h3>
                        <Icon size={16} /> {step.title}
                      </h3>
                      <p>{step.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section
        className="visit-cta"
        style={{
          backgroundImage: `linear-gradient(rgba(4,17,31,.78),rgba(4,17,31,.82)),url("${heroImage}")`,
        }}
      >
        <div className="container">
          <Reveal>
            <span className="eyebrow light">Your Next Step Matters</span>
            <h2>
              We'll See You
              <br />
              At Iworoko.
            </h2>
            <p>
              You're always welcome. Plan your visit, send a prayer request, or simply say hello — we would love to
              meet you.
            </p>
            <div className="hero-actions">
              <Link className="button gold" to="/contact">
                Plan Your Visit <ArrowRight size={16} />
              </Link>
              <Link className="button ghost" to="/contact">
                Send a Prayer Request
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <DepartmentJoinForm open={Boolean(joinDept)} department={joinDept} onOpenChange={(o) => !o && setJoinDept(null)} />
      <ImNewForm open={imNewOpen} onClose={() => setImNewOpen(false)} />
    </>
  );
}
