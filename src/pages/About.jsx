import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import { church, leadership, stats } from "../data/church";
import usePageTitle from "../hooks/usePageTitle";
import bishopImage from "../assets/images/leadership/bishop-david-oyedepo.jpg";

const storyImage = "https://images.unsplash.com/photo-1510590337019-5ef8d3d32116?auto=format&fit=crop&w=1600&q=90";

export default function About() {
  usePageTitle("About Us");
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="A Commission Of Faith, A Family Of Winners"
        text={church.description}
        image={storyImage}
      />

      <section className="section">
        <div className="container split-story">
          <Reveal>
            <span className="eyebrow">Our Story</span>
            <h2>
              Rooted in faith.
              <br />
              Growing in purpose.
            </h2>
          </Reveal>
          <Reveal>
            <p>
              Living Faith Church (Winners Chapel) Iworoko is a branch of Living Faith Church Worldwide, founded in
              1981 under the visionary leadership of Bishop David O. Oyedepo. We are a vibrant community where lives
              are transformed through the power of God's word.
            </p>
            <p>
              We believe in the covenant of prosperity, divine health, and supernatural breakthroughs. As a church in
              a school area, our family is made up of students, young alumni, and school-area families — and every
              service is an encounter with the living God.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="dark-panel">
        <div className="container three-values">
          {stats.map((s, i) => (
            <div key={s.label}>
              <span>0{i + 1}</span>
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container leadership-placeholder">
          <Reveal>
            <span className="eyebrow">Leadership</span>
            <h2>
              Served by people
              <br />
              with a heart for God.
            </h2>
            {leadership.map((leader) => (
              <div className="leader-brief" key={leader.name}>
                <b>{leader.name}</b>
                <small>{leader.role}</small>
                <p>{leader.text}</p>
              </div>
            ))}
            <Link className="button dark" to="/contact">
              Connect With Us <ArrowRight size={16} />
            </Link>
          </Reveal>
          <img src={bishopImage} alt="Bishop David O. Oyedepo" loading="lazy" />
        </div>
      </section>

      <section className="section alumni-tease">
        <div className="container split-story">
          <Reveal>
            <span className="eyebrow">Students & Graduates</span>
            <h2>
              A home for
              <br />
              campus champions.
            </h2>
          </Reveal>
          <Reveal>
            <p>
              Iworoko is a school area, and graduates are a vital part of our family. From Graduate Fellowship to
              Campus Mentor Teams, our alumni stay connected, mentor students, and keep the campus church thriving
              beyond graduation.
            </p>
            <Link className="text-link" to="/alumni">
              Explore Our Alumni Ministry <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
