import { education } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <SectionHeading number="04" title="Education" />

        <div className="edu-ledger">
          {education.map((item, idx) => (
            <Reveal key={item.degree} className="edu-row" delay={idx * 0.04}>
              <div className="edu-period">{item.period}</div>
              <div className="edu-main">
                <h3>{item.degree}</h3>
                <p className="edu-school">
                  {item.institution} · {item.board}
                </p>
              </div>
              <div className="edu-score">{item.score}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
