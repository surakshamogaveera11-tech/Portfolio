import { skillGroups, softSkills } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="ed-section">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Tools &amp;"
          italic="languages."
          aside="A straightforward list of what I use for coursework and personal projects — no percentage bars."
        />

        <div className="skills-groups">
          {skillGroups.map((group, idx) => (
            <Reveal className="skill-group-card" key={group.title} delay={idx * 0.06}>
              <h3>{group.title}</h3>
              <p className="skill-group-sub">{group.subtitle}</p>
              <div className="pill-wrap">
                {group.items.map((item) => (
                  <span className="skill-pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="strengths-strip" delay={0.1}>
          <span className="strengths-label">How I work:</span>
          {softSkills.map((item) => (
            <span className="strength-pill" key={item}>
              {item}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
