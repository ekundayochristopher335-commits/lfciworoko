export default function SectionIntro({ eyebrow, title, text, align = "" }) {
  return (
    <div className={`section-intro ${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}