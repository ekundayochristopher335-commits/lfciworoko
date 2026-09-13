import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import DepartmentJoinForm from "../components/ui/DepartmentJoinForm";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

export default function Ministries() {
  const { departments } = useChurch();
  usePageTitle("Departments & Ministries");
  const [joinDept, setJoinDept] = useState(null);

  return (
    <>
      <PageHero
        eyebrow="Find Your Place"
        title="Departments For Every Gift"
        text="Every believer has a place to serve. Discover where your gift fits — and get connected with a team today."
        image="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section">
        <div className="container">
          <div className="ministry-directory">
            {departments.map((m, i) => (
              <Reveal key={m.id}>
                <button
                  type="button"
                  className="directory-card as-button"
                  onClick={() => setJoinDept(m.title)}
                >
                  <div className="directory-number">0{i + 1}</div>
                  <img src={m.image} alt={m.title} loading="lazy" />
                  <div>
                    <span>{m.subtitle}</span>
                    <h2>{m.title}</h2>
                    <p>{m.text}</p>
                    <b>
                      Join This Team <ArrowRight size={15} />
                    </b>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <DepartmentJoinForm open={Boolean(joinDept)} department={joinDept} onOpenChange={(o) => !o && setJoinDept(null)} />
    </>
  );
}
