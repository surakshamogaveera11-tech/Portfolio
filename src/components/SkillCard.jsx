import Reveal from "./Reveal";

export default function SkillCard({ title, tag, skills }) {
  return (
    <Reveal className="glass-card animated-border skill-group-card">
      <div className="skill-group-head">
        <h3 style={{ fontSize: "1.12rem" }}>{title}</h3>
        {tag && <span className="tech-category-tag">{tag}</span>}
      </div>

      <div className="skill-list">
        {skills.map((skill) => (
          <div className="skill-row" key={skill.name}>
            <div>
              <strong>{skill.name}</strong>
              {skill.detail && <small>{skill.detail}</small>}
            </div>
            <span className="skill-badge">{skill.badge || skill.level}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
