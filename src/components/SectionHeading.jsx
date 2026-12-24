import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, before, highlight, subtitle }) {
  return (
    <div className="section-head">
      <Reveal className="eyebrow">
        <span className="eyebrow-dot" />
        <span>{eyebrow}</span>
      </Reveal>
      <Reveal as="h2" className="section-title" delay={0.05}>
        {before}
        <span className="grad">{highlight}</span>
      </Reveal>
      {subtitle && (
        <Reveal as="p" className="section-subtitle" delay={0.1}>
          {subtitle}
        </Reveal>
      )}
    </div>
  );
}
