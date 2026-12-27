import Reveal from "./Reveal";

export default function SectionHeading({ number, title, direction = "left" }) {
  return (
    <Reveal className="section-head" direction={direction}>
      <span className="section-num">{number}.</span>
      <h2>{title}</h2>
      <span className="section-line" aria-hidden="true" />
    </Reveal>
  );
}
