import { certifications } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="training">
      <div className="inner">
        <SectionHeading number="03" title="Training" direction="left" />

        <div className="training-timeline">
          {certifications.map((item, idx) => (
            <Reveal
              key={item.id}
              className="timeline-row"
              direction="left"
              delay={Math.min(idx * 0.04, 0.24)}
            >
              <div className="timeline-left">
                <span>{item.tag}</span>
                <span className="timeline-left-sub">{item.issuer}</span>
              </div>

              <div className="timeline-right">
                <span className="timeline-dot" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
