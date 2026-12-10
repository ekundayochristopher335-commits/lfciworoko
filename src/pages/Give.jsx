import { useState } from "react";
import { ArrowRight, Copy, Check, Gem, Sprout, Flame, Heart, ShieldCheck } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import { useChurch } from "../lib/useChurch";
import usePageTitle from "../hooks/usePageTitle";

const optionIcon = { gem: Gem, sprout: Sprout, flame: Flame };

export default function Give() {
  const { giving, church, whatsappLink, siteContent } = useChurch();
  const giveContent = siteContent.give_page || {};
  usePageTitle("Give");
  const [copied, setCopied] = useState(null);

  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Give"
        title="Giving Is An Act Of Worship"
        text={giveContent.intro || "Honour the Lord with your substance, sow into the work of the kingdom, and help create room for ministry and community impact."}
        image="https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section">
        <div className="container">
          <div className="giving-options">
            {giving.options.map((option, i) => {
              const Icon = optionIcon[option.icon] || Heart;
              return (
                <Reveal key={option.title}>
                  <article className="giving-option">
                    <span className="giving-option-icon">
                      <Icon size={19} />
                    </span>
                    <h3>{option.title}</h3>
                    <p>{option.text}</p>
                    <small>0{i + 1}</small>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="container-inner giving-grid">
            <Reveal>
              <span className="eyebrow">Your Generosity</span>
              <h2>Give with purpose.</h2>
              <p>{giveContent.verse || giving.verse}</p>
              <p>{giveContent.note || "Every gift — tithe, offering, or special seed — is received with thanksgiving and applied faithfully to the work of God in Iworoko and beyond."}</p>
              <div className="giving-points">
                <span>
                  <Heart size={17} /> Worship
                </span>
                <span>
                  <ShieldCheck size={17} /> Covenant
                </span>
                <span>
                  <Gem size={17} /> Kingdom Impact
                </span>
              </div>
            </Reveal>
            <Reveal>
              <div className="giving-box">
                <h3>Bank Details</h3>
                <p>Tithe, offering and seed payments can be made to the church account below.</p>
                {giving.bank.map((detail) => (
                  <div className="bank-line" key={detail.label}>
                    <small>{detail.label}</small>
                    <b>{detail.value}</b>
                    <button
                      type="button"
                      className="copy-button"
                      onClick={() => copy(detail.value)}
                      aria-label={`Copy ${detail.label}`}
                    >
                      {copied === detail.value ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                ))}
                <a
                  className="button gold"
                  href={whatsappLink("Hello! I have a question about giving/tithes to Living Faith Church Iworoko.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask About Giving <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>
          <p className="contact-lead muted-note">
            For enquiries, contact the church office at {church.phoneDisplay} or via WhatsApp.
          </p>
        </div>
      </section>
    </>
  );
}
