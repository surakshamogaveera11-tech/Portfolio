import Reveal from "./Reveal";

export default function SectionHeading({ number, title, lead }) {
  return (
    <Reveal className="section-index-row">
      <div className="section-number" aria-hidden="true">
        {number}
      </div>
      <div className="section-heading-text">
        <h2 className="section-title">{title}</h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
    </Reveal>
  );
}
