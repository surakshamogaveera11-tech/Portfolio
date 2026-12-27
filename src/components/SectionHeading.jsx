import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, italic, aside }) {
  return (
    <Reveal className="section-label-row">
      <div>
        {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
        <h2 className="section-heading">
          {title} {italic && <em>{italic}</em>}
        </h2>
      </div>
      {aside && <p className="section-aside">{aside}</p>}
    </Reveal>
  );
}
