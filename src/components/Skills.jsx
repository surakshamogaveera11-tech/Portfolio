import { skillGroups, softSkills } from "../data/portfolio";
import useInView from "../hooks/useInView";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function SkillGroup({ title, items, groupIndex }) {
  const [ref, inView] = useInView(0.15);

  return (
    <div
      ref={ref}
      className={`skill-panel slide-reveal from-right ${inView ? "is-visible" : ""}`}
      style={{ transitionDelay: `${groupIndex * 0.08}s` }}
    >
      <h3>
        <span>{title}</span>
        <span className="skill-panel-count">{String(items.length).padStart(2, "0")}</span>
      </h3>

      <ul className="skill-items-list">
        {items.map((item, idx) => (
          <li
            key={item.name}
            className="skill-list-item"
            style={{ transitionDelay: `${groupIndex * 0.08 + idx * 0.07}s` }}
          >
            <span className="skill-item-name">
              <span className="skill-item-bullet" aria-hidden="true" />
              {item.name}
            </span>
            <span className="skill-item-note">{item.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="inner">
        <SectionHeading number="02" title="Skills" direction="right" />

        <div className="skills-grid">
          {skillGroups.map((group, idx) => (
            <SkillGroup key={group.title} groupIndex={idx} {...group} />
          ))}
        </div>

        <Reveal className="soft-skills-bar" direction="left" delay={0.1}>
          <span className="soft-label">Strengths:</span>
          <span className="soft-value">{softSkills.join(" · ")}</span>
        </Reveal>
      </div>
    </section>
  );
}
