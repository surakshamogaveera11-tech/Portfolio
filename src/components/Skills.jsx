import { skillGroups, softSkills } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHeading
          number="03"
          title="What I work with"
          lead="Grouped honestly by area — no arbitrary percentage bars or ratings."
        />

        <div className="skills-columns">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.title} className="skill-group" delay={idx * 0.05}>
              <h3>{group.title}</h3>
              <ul className="skill-group-list">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span className="skill-name">{item.name}</span>
                    <span className="skill-note">{item.note}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="soft-skills-line" delay={0.1}>
          <span className="soft-skills-label">How I work</span>
          <span className="soft-skills-text">{softSkills.join(" · ")}</span>
        </Reveal>
      </div>
    </section>
  );
}
