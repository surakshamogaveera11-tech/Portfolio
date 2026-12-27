import { education } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education">
      <div className="inner">
        <SectionHeading number="05" title="Education" direction="left" />

        <Reveal className="edu-table" direction="left">
          <div className="edu-table-head" aria-hidden="true">
            <span>Period</span>
            <span>Qualification &amp; Institution</span>
            <span style={{ textAlign: "right" }}>Result</span>
          </div>

          {education.map((item) => (
            <div key={item.degree} className="edu-table-row">
              <div className="edu-col-period">{item.period}</div>
              <div className="edu-col-main">
                <h3>{item.degree}</h3>
                <p>
                  {item.institution} · {item.board}
                </p>
              </div>
              <div className="edu-col-score">{item.score}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
