import { education } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="ed-section">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Academic" italic="path." />

        <div className="edu-blocks">
          {education.map((item, idx) => (
            <Reveal className="edu-block" key={item.degree} delay={idx * 0.05}>
              <div>
                <span className="edu-big-number">{item.big}</span>
                <span className="edu-big-label">{item.bigLabel}</span>
              </div>

              <div className="edu-details">
                <h3>{item.degree}</h3>
                <p>
                  {item.institution} · {item.board}
                </p>
              </div>

              <span className="edu-period-pill">{item.period}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
